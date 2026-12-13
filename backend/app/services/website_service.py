
import ipaddress
import socket
from urllib.parse import urlparse

import httpx
from bs4 import BeautifulSoup


def validate_website_url(url: str):
    parsed = urlparse(url)

    if parsed.scheme not in ("http", "https"):
        raise ValueError("Only HTTP and HTTPS websites are allowed.")

    if not parsed.hostname:
        raise ValueError("Please enter a valid website URL.")

    hostname = parsed.hostname

    # Block localhost and local network addresses.
    if hostname.lower() == "localhost":
        raise ValueError("Local websites cannot be analyzed.")

    try:
        addresses = socket.getaddrinfo(hostname, None)
        for address in addresses:
            ip = ipaddress.ip_address(address[4][0])
            if not ip.is_global:
                raise ValueError("Private or restricted website addresses are not allowed.")
    except socket.gaierror:
        raise ValueError("Could not find this website. Check the URL.")

    return parsed


async def analyze_website(url: str):
    parsed = validate_website_url(url)

    headers = {
        "User-Agent": "MarketMindAI/1.0 WebsiteAnalyzer"
    }

    async with httpx.AsyncClient(
        timeout=15,
        follow_redirects=False,
        headers=headers
    ) as client:

        async with client.stream("GET", url) as response:
            response.raise_for_status()

            content_type = response.headers.get("content-type", "")

            if "text/html" not in content_type.lower():
                raise ValueError("The provided URL does not return an HTML webpage.")

            content = bytearray()

            async for chunk in response.aiter_bytes():
                content.extend(chunk)

                if len(content) > 1_000_000:
                    raise ValueError("Website content is too large to analyze.")

    soup = BeautifulSoup(bytes(content), "html.parser")

    # Remove unnecessary HTML elements.
    for element in soup(["script", "style", "noscript", "svg"]):
        element.decompose()

    title = soup.title.get_text(strip=True) if soup.title else ""

    meta_description = ""
    description_tag = soup.find("meta", attrs={"name": "description"})

    if description_tag:
        meta_description = description_tag.get("content", "")

    headings = [
        heading.get_text(" ", strip=True)
        for heading in soup.find_all(["h1", "h2", "h3"])[:15]
    ]

    paragraphs = [
        paragraph.get_text(" ", strip=True)
        for paragraph in soup.find_all("p")
        if paragraph.get_text(strip=True)
    ][:15]

    page_text = " ".join(paragraphs)

    return {
        "website": url,
        "domain": parsed.hostname,
        "title": title,
        "description": meta_description,
        "headings": headings,
        "content": page_text[:5000],
        "status": "success"
    }

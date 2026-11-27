def page_bounds(page: int, size: int) -> tuple[int, int]:
    """(offset, limit) for a page number starting at 1, like the page numbers users see."""
    if page < 1 or size < 1:
        raise ValueError("page and size must be >= 1")
    return (page - 1) * size, size

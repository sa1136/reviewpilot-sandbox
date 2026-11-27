def page_bounds(page: int, size: int) -> tuple[int, int]:
    """(offset, limit) for a zero based page number."""
    if page < 0 or size < 1:
        raise ValueError("page must be >= 0 and size >= 1")
    return page * size, size

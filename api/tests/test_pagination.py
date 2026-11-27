import pytest

from app.pagination import page_bounds


def test_first_page():
    assert page_bounds(1, 50) == (0, 50)


def test_third_page():
    assert page_bounds(3, 50) == (100, 50)


@pytest.mark.parametrize("page", [0, -1])
def test_rejects_pages_below_one(page):
    with pytest.raises(ValueError):
        page_bounds(page, 50)

import pytest

from app.pagination import page_bounds


def test_first_page():
    assert page_bounds(0, 50) == (0, 50)


def test_third_page():
    assert page_bounds(2, 50) == (100, 50)


def test_rejects_negative_page():
    with pytest.raises(ValueError):
        page_bounds(-1, 50)

# Copyright the T3 contributors.
# SPDX-License-Identifier: MIT
import t3_python


def test_exports_version() -> None:
    assert isinstance(t3_python.__version__, str)
    assert t3_python.__version__.count(".") >= 1

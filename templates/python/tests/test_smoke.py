# Copyright the Bina contributors.
# SPDX-License-Identifier: Apache-2.0
import bina_python


def test_exports_version() -> None:
    assert isinstance(bina_python.__version__, str)
    assert bina_python.__version__.count(".") >= 1

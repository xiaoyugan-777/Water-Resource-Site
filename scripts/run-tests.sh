#!/usr/bin/env sh
set -eu

test_python="${PYTHON:-python3}"
if [ -x ".venv/bin/python" ]; then
  test_python=".venv/bin/python"
fi

exec "$test_python" -m unittest discover -s tests -p 'test_*.py' -v

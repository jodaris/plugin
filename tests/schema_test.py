"""Run: uvx --from jsonschema python -I tests/schema_test.py"""
import json, pathlib
from jsonschema import Draft202012Validator as V
s = json.loads((pathlib.Path(__file__).resolve().parent.parent / "skills/jodaris-security/references/audit-report.schema.json").read_text())
V.check_schema(s)
def strict(n):
    if "object" in [n.get("type")]:
        assert n["additionalProperties"] is False and set(n["required"]) == set(n["properties"])
        for c in n["properties"].values(): strict(c)
    if n.get("type") == "array": strict(n["items"])
    assert not {"allOf", "anyOf", "oneOf", "if", "then", "not", "pattern", "format"} & set(n)
strict(s)
print("schema: valid and strict-output shaped")

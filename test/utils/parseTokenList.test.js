import { parseTokenList } from "../../src/utils.js";

describe("parseTokenList", () => {
  it("trims spaces and tabs around comma-separated entity tags", () => {
    expect(parseTokenList('\t"one" \t, \tW/"two"\t, \t')).toEqual([
      '"one"',
      'W/"two"',
    ]);
  });

  it("ignores empty entries", () => {
    expect(parseTokenList(" \t,\t, ")).toEqual([]);
  });
});

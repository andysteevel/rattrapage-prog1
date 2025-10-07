import { expect } from "chai";
import { describe } from "mocha";
import { countNumberInString } from "../src/Exo2.js";

describe("affiche le nombre impair dans un atbleau", () => {
    it("should return 7 when the input is [7]", () => {
        expect(countNumberInString([7])).to.be.equal(7)
    })
    it("should return 4 when the input is [1,2,2,3,3,3,4,3,3,3,2,2,1]", () => {
        expect(countNumberInString([1,2,2,3,3,3,4,3,3,3,2,2,1])).to.be.equal(4)
    })
})
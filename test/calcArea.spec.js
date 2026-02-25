/*
* File: calcArea.spec.js
* Author: Bihari Regina
* Copyright: 2026, Bihari Regina
* Group: Szoft I
* Date: 2026-02-25
* Github: https://github.com/bihariregina/dolgozatpotlas
* Licenc: MIT
*/

import { expect } from "chai";
import { calcArea } from "../src/circle.js";

describe("calcArea függvény teszt", () => {


    it("r = 2 esetén helyes terület", () => {
        const result = calcArea(2);
        expect(result).to.be.closeTo(12.566, 0.001);
    });

    it("r = 5 esetén helyes terület", () => {
        const result = calcArea(5);
        expect(result).to.be.closeTo(Math.PI * 25, 0.0001);
    });

 
    it("nagyon kis pozitív szám", () => {
        const result = calcArea(0.0001);
        expect(result).to.be.closeTo(Math.PI * 0.0001 * 0.0001, 0.000000001);
    });

    it("10 000 000 még elfogadott", () => {
        const result = calcArea(10000000);
        expect(result).to.be.closeTo(Math.PI * 10000000 * 10000000, 1);
    });


    it("nem szám esetén hiba", () => {
        expect(() => calcArea("abc"))
            .to.throw("Invalid radius. Only numbers are allowed.");
    });

    it("negatív szám esetén hiba", () => {
        expect(() => calcArea(-3))
            .to.throw("Invalid radius. Only positive numbers are allowed.");
    });

    it("0 esetén hiba", () => {
        expect(() => calcArea(0))
            .to.throw("Invalid radius. Only positive numbers are allowed.");
    });

    it("túl nagy szám esetén hiba", () => {
        expect(() => calcArea(10000001))
            .to.throw("Invalid radius. Only numbers less than 10000000 are allowed.");
    });

});




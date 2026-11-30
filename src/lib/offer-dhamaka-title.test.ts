import assert from "node:assert/strict";
import test from "node:test";
import {
  isOfferDhamakaSectionTitle,
  isPriceDropSectionTitle,
  offerDhamakaCountLabel,
  offerDhamakaSeeAllLabel,
} from "./offer-dhamaka-title.ts";

test("isPriceDropSectionTitle matches Price Drop only (not dhamaka / special offers)", () => {
  assert.equal(isPriceDropSectionTitle("PRICE DROP"), true);
  assert.equal(isPriceDropSectionTitle("Price Drop"), true);
  assert.equal(isPriceDropSectionTitle("Weekend price drop deals"), true);
  assert.equal(isPriceDropSectionTitle("Special Offers"), false);
  assert.equal(isPriceDropSectionTitle("Weekend dhamaka"), false);
  assert.equal(isPriceDropSectionTitle("Offer Dhamaka"), false);
  assert.equal(isPriceDropSectionTitle("Daily Dairy"), false);
  assert.equal(isPriceDropSectionTitle("Festive"), false);
  // Alias kept for older imports
  assert.equal(isOfferDhamakaSectionTitle("PRICE DROP"), true);
  assert.equal(isOfferDhamakaSectionTitle("Offer Dhamaka"), false);
});

test("offerDhamakaSeeAllLabel caps at 10+", () => {
  assert.equal(offerDhamakaSeeAllLabel(0), "See all deals");
  assert.equal(offerDhamakaSeeAllLabel(1), "See all 1 deal");
  assert.equal(offerDhamakaSeeAllLabel(8), "See all 8 deals");
  assert.equal(offerDhamakaSeeAllLabel(10), "See all 10+ deals");
  assert.equal(offerDhamakaSeeAllLabel(12), "See all 10+ deals");
  assert.equal(offerDhamakaCountLabel(12), "10+ deals");
});

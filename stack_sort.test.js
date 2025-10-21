const sort = require('./stack_sort');

describe('sort', () => {

  test.each([
    [ 5, 5, 5 ],
  ])("is standard", (width, height, length) => {
    const mass = 10;
    expect(sort(width, height, length, mass)).toEqual("STANDARD");
  });

  test.each([
    [ "width", 200, 5, 5, 10 ],
    [ "height", 5, 200, 5, 10 ],
    [ "length", 5, 5, 200, 10 ],
    [ "heavy", 5, 5,   5, 50 ],
    [ "too large", 100, 100, 100, 10 ],
    [ "too large, too wide", 200, 100, 100, 10 ],
    [ "too large, too high", 100, 200, 100, 10 ],
    [ "too large, too long", 100, 100, 200, 10 ],
  ])("is special - %s", (_, width, height, length, mass) => {
    expect(sort(width, height, length, mass)).toEqual("SPECIAL");
  });

  test.each([
    [ "width and mass", 200, 5, 5, 50 ],
    [ "height and mass", 5, 200, 5, 50 ],
    [ "length and mass", 5, 5, 200, 50 ],
    [ "too large, too heavy", 100, 100, 100, 50 ],
  ])("is rejected - %s", (_, width, height, length, mass) => {
    expect(sort(width, height, length, mass)).toEqual("REJECTED");
  });

});

const assert = require("node:assert/strict");
const utils = require("../app/utils.js");

console.log("test");

global.activeBlockchain = "regtest";
assert.equal(utils.estimatedSupply(149).toString(), "7500");
assert.equal(utils.estimatedSupply(150).toString(), "7525");
assert.equal(utils.estimatedSupply(151).toString(), "7550");
assert.equal(utils.estimatedSupply(300).toString(), "11262.5");

global.activeBlockchain = "main";
assert.equal(utils.estimatedSupply(210000).toString(), "10500025");
assert.equal(utils.estimatedSupply(840000).minus(utils.estimatedSupply(839999)).toString(), "3.125");

(async () => {
	const perfResults = {};

	await utils.timePromise("abc", async () => {
		const x = utils.estimatedSupply(4802177);
		console.log("xxx: " + x);

	}, perfResults);

	console.log("perfResults: " + JSON.stringify(perfResults));

	process.exit(0);
})();

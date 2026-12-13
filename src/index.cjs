'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	extractFields: { path: "/rest/web_extract", method: "POST" },
	diffPage: { path: "/rest/web_diff", method: "POST" },
	watchPrice: { path: "/rest/price_watch", method: "POST" },
};

/** 선택자·프롬프트로 값 추출 */
function extractFields(input, options) {
	return request(OPS.extractFields, input, options);
}

/** 페이지 변경 비교 */
function diffPage(input, options) {
	return request(OPS.diffPage, input, options);
}

/** 상품 가격 변동 */
function watchPrice(input, options) {
	return request(OPS.watchPrice, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		extractFields: bind(extractFields),
		diffPage: bind(diffPage),
		watchPrice: bind(watchPrice),
	};
}

module.exports = extractFields;
module.exports.default = extractFields;
Object.assign(module.exports, { extractFields, diffPage, watchPrice, createClient, ApickError });

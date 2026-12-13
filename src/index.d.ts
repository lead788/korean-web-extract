export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface ExtractFieldsInput {
	/** 가져올 페이지 주소(http/https). */
	url: string;
	/** 필드명 → CSS 선택자 객체. 예: {"title":"h1","price":".price"}. prompt 를 쓰면 생략할 수 있습니다. */
	schema?: unknown;
	/** 찾을 값을 자연어로. schema 없이 쓰면 게이트웨이 모델이 구조화합니다. */
	prompt?: string;
}
/** 선택자·프롬프트로 값 추출 */
export function extractFields(input: ExtractFieldsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface DiffPageInput {
	/** 현재 페이지 주소. */
	url: string;
	/** 이전 스냅샷 텍스트(없으면 previous_url 사용). */
	previous_text?: string;
	/** 현재 텍스트를 직접 넘길 때(없으면 url 을 가져옵니다). */
	current_text?: string;
	/** 이전 스냅샷 페이지 주소. */
	previous_url?: string;
}
/** 페이지 변경 비교 */
export function diffPage(input: DiffPageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface WatchPriceInput {
	/** 상품 페이지 주소. */
	url: string;
	/** 가격 요소 선택자. 없으면 JSON-LD·본문 패턴을 씁니다. */
	selector?: string;
	/** 이전 가격(숫자). */
	previous_price?: number;
}
/** 상품 가격 변동 */
export function watchPrice(input: WatchPriceInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	extractFields(input: ExtractFieldsInput, options?: ApickOptions): Promise<ApickResponse>;
	diffPage(input: DiffPageInput, options?: ApickOptions): Promise<ApickResponse>;
	watchPrice(input: WatchPriceInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof extractFields;
export default main;

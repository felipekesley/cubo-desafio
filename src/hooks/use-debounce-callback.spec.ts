import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useDebounceCallback } from "./use-debounce-callback";

describe("useDebounceCallback", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.restoreAllMocks();
		vi.useRealTimers();
	});

	it("deve atrasar a execução do callback pelo tempo especificado", () => {
		const mockCallback = vi.fn();
		const { result } = renderHook(() => useDebounceCallback(mockCallback, 500));
		const [debouncedFunction] = result.current;

		act(() => {
			debouncedFunction("test1");
			debouncedFunction("test2");
			debouncedFunction("test3");
		});

		// Não deve ter sido chamado imediatamente
		expect(mockCallback).not.toHaveBeenCalled();

		// Avança 499ms (ainda não deve chamar)
		act(() => {
			vi.advanceTimersByTime(499);
		});
		expect(mockCallback).not.toHaveBeenCalled();

		// Avança mais 1ms
		act(() => {
			vi.advanceTimersByTime(1);
		});

		// Só a última chamada deve ser processada
		expect(mockCallback).toHaveBeenCalledTimes(1);
		expect(mockCallback).toHaveBeenCalledWith("test3");
	});

	it("deve cancelar o timer pendente se a função cancel for invocada", () => {
		const mockCallback = vi.fn();
		const { result } = renderHook(() => useDebounceCallback(mockCallback, 500));
		const [debouncedFunction, cancelDebounce] = result.current;

		act(() => {
			debouncedFunction("prevent-me");
		});

		// Cancela imediatamente antes do tempo acabar
		act(() => {
			cancelDebounce();
		});

		act(() => {
			vi.runAllTimers();
		});

		expect(mockCallback).not.toHaveBeenCalled();
	});

	it("deve limpar automaticamente o timeout após ser desmontado (unmount)", () => {
		const mockCallback = vi.fn();
		const { result, unmount } = renderHook(() => useDebounceCallback(mockCallback, 500));
		const [debouncedFunction] = result.current;

		act(() => {
			debouncedFunction("will-unmount");
		});

		// Desmonta o hook (dispara o useEffect cleanup)
		unmount();

		act(() => {
			vi.runAllTimers();
		});

		expect(mockCallback).not.toHaveBeenCalled();
	});
});

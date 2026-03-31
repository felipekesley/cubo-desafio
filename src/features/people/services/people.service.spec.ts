import { axiosClient } from "@/lib/axios";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { peopleService } from "./people.service";

// Mock do Axios
vi.mock("@/lib/axios", () => ({
	axiosClient: {
		get: vi.fn(),
	},
}));

const mockPerson = {
	name: "Luke Skywalker",
	height: "172",
	mass: "77",
	hair_color: "blond",
	skin_color: "fair",
	eye_color: "blue",
	birth_year: "19BBY",
	gender: "male",
	homeworld: "https://swapi.dev/api/planets/1/",
	films: ["https://swapi.dev/api/films/1/"],
	species: [],
	vehicles: ["https://swapi.dev/api/vehicles/14/"],
	starships: ["https://swapi.dev/api/starships/12/"],
	created: "2014-12-09T13:50:51.644000Z",
	edited: "2014-12-20T21:17:56.891000Z",
	url: "https://swapi.dev/api/people/1/",
};

describe("peopleService", () => {
	it("deve buscar uma lista de pessoas e validar o retorno com Zod com sucesso", async () => {
		const mockResponse = {
			data: {
				count: 1,
				next: null,
				previous: null,
				results: [mockPerson],
			},
		};

		// Define o que o Axios vai retornar
		vi.mocked(axiosClient.get).mockResolvedValueOnce(mockResponse);

		const result = await peopleService.getPeople({ page: 1, search: "luke" });

		// Verifica se o Axios foi chamado corretamente com os parâmetros de paginação e busca
		expect(axiosClient.get).toHaveBeenCalledWith("/people", {
			params: { page: 1, search: "luke" },
		});

		// Verifica se o resultado processado pelo Zod foi validado e tipado corretamente
		expect(result.count).toBe(1);
		expect(result.results[0].name).toBe("Luke Skywalker");
	});

	it("deve falhar se a API retornar um formato inesperado que quebre o schema do Zod", async () => {
		const invalidMockResponse = {
			data: {
				count: 1,
				next: null,
				previous: null,
				results: [
					{
						name: "Luke Sem URL",
						// Formato inválido. Isso vai disparar o erro do Zod!
					},
				],
			},
		};

		vi.mocked(axiosClient.get).mockResolvedValueOnce(invalidMockResponse);

		// Como o schema falhou, a promise rejeita com falha de parse!
		await expect(peopleService.getPeople({ page: 1 })).rejects.toThrow(z.ZodError);
	});

	it("deve buscar um único personagem pelo ID e validar com Zod com sucesso", async () => {
		const mockResponse = { data: mockPerson };
		vi.mocked(axiosClient.get).mockResolvedValueOnce(mockResponse);

		const result = await peopleService.getPersonById("1");

		expect(axiosClient.get).toHaveBeenCalledWith("/people/1");
		expect(result.name).toBe("Luke Skywalker");
	});
});

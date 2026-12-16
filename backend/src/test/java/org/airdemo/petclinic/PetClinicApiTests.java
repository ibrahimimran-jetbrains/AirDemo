package org.airdemo.petclinic;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@DirtiesContext
class PetClinicApiTests {

	@Autowired
	MockMvc mvc;

	@Test
	void findsOwnersByLastNamePrefix() throws Exception {
		mvc.perform(get("/api/owners").param("lastName", "dav"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$", hasSize(2)))
			.andExpect(jsonPath("$[0].firstName").value("Betty"));
	}

	@Test
	void ownerIncludesPetsAndVisits() throws Exception {
		mvc.perform(get("/api/owners/6"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.pets", hasSize(2)))
			.andExpect(jsonPath("$.pets[0].name").value("Max"))
			.andExpect(jsonPath("$.pets[0].visits", hasSize(2)));
	}

	@Test
	void unknownOwnerIs404() throws Exception {
		mvc.perform(get("/api/owners/999")).andExpect(status().isNotFound());
	}

	@Test
	void rejectsInvalidOwner() throws Exception {
		mvc.perform(post("/api/owners").contentType(MediaType.APPLICATION_JSON)
			.content("{\"firstName\":\"A\",\"lastName\":\"B\",\"address\":\"x\",\"city\":\"y\",\"telephone\":\"12\"}"))
			.andExpect(status().isBadRequest())
			.andExpect(jsonPath("$.errors.telephone").exists());
	}

	@Test
	void addsPetAndVisit() throws Exception {
		mvc.perform(post("/api/owners/1/pets").contentType(MediaType.APPLICATION_JSON)
			.content("{\"name\":\"Nibbles\",\"birthDate\":\"2024-01-01\",\"type\":{\"id\":6}}"))
			.andExpect(status().isCreated())
			.andExpect(jsonPath("$.id").isNumber())
			.andExpect(jsonPath("$.type.name").value("hamster"));
		mvc.perform(post("/api/owners/1/pets/1/visits").contentType(MediaType.APPLICATION_JSON)
			.content("{\"date\":\"2026-12-01\",\"description\":\"checkup\"}"))
			.andExpect(status().isCreated())
			.andExpect(jsonPath("$.id").isNumber());
		mvc.perform(get("/api/owners/1"))
			.andExpect(jsonPath("$.pets", hasSize(2)))
			.andExpect(jsonPath("$.pets[0].name").value("Leo"))
			.andExpect(jsonPath("$.pets[0].visits[0].description").value("checkup"));
	}

	@Test
	void listsVets() throws Exception {
		mvc.perform(get("/api/vets"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$", hasSize(6)))
			.andExpect(jsonPath("$[0].lastName").value("Carter"));
	}

}

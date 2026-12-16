package org.airdemo.petclinic.owner;

import java.util.List;

import org.airdemo.petclinic.system.NotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
@Transactional
public class OwnerController {

	private final OwnerRepository owners;

	private final PetTypeRepository petTypes;

	private final PetRepository pets;

	private final VisitRepository visits;

	public OwnerController(OwnerRepository owners, PetTypeRepository petTypes, PetRepository pets,
			VisitRepository visits) {
		this.owners = owners;
		this.petTypes = petTypes;
		this.pets = pets;
		this.visits = visits;
	}

	@GetMapping("/owners")
	@Transactional(readOnly = true)
	public List<Owner> findOwners(@RequestParam(defaultValue = "") String lastName) {
		return owners.findByLastNameStartingWithIgnoreCaseOrderByLastNameAscFirstNameAsc(lastName.trim());
	}

	@GetMapping("/owners/{ownerId}")
	@Transactional(readOnly = true)
	public Owner getOwner(@PathVariable int ownerId) {
		return findOwner(ownerId);
	}

	@PostMapping("/owners")
	@ResponseStatus(HttpStatus.CREATED)
	public Owner createOwner(@Valid @RequestBody Owner owner) {
		owner.setId(null);
		return owners.save(owner);
	}

	@PutMapping("/owners/{ownerId}")
	public Owner updateOwner(@PathVariable int ownerId, @Valid @RequestBody Owner form) {
		Owner owner = findOwner(ownerId);
		owner.setFirstName(form.getFirstName());
		owner.setLastName(form.getLastName());
		owner.setAddress(form.getAddress());
		owner.setCity(form.getCity());
		owner.setTelephone(form.getTelephone());
		return owner;
	}

	@GetMapping("/pettypes")
	@Transactional(readOnly = true)
	public List<PetType> getPetTypes() {
		return petTypes.findAllByOrderByNameAsc();
	}

	@PostMapping("/owners/{ownerId}/pets")
	@ResponseStatus(HttpStatus.CREATED)
	public Pet addPet(@PathVariable int ownerId, @Valid @RequestBody Pet form) {
		Owner owner = findOwner(ownerId);
		Pet pet = new Pet();
		applyPetForm(pet, form);
		owner.addPet(pet);
		return pets.save(pet);
	}

	@PutMapping("/owners/{ownerId}/pets/{petId}")
	public Pet updatePet(@PathVariable int ownerId, @PathVariable int petId, @Valid @RequestBody Pet form) {
		Pet pet = findPet(findOwner(ownerId), petId);
		applyPetForm(pet, form);
		return pet;
	}

	@PostMapping("/owners/{ownerId}/pets/{petId}/visits")
	@ResponseStatus(HttpStatus.CREATED)
	public Visit addVisit(@PathVariable int ownerId, @PathVariable int petId, @Valid @RequestBody Visit form) {
		Owner owner = findOwner(ownerId);
		Visit visit = new Visit();
		visit.setDate(form.getDate());
		visit.setDescription(form.getDescription());
		findPet(owner, petId).addVisit(visit);
		return visits.save(visit);
	}

	private void applyPetForm(Pet pet, Pet form) {
		pet.setName(form.getName());
		pet.setBirthDate(form.getBirthDate());
		pet.setType(petTypes.findById(form.getType().getId())
			.orElseThrow(() -> new NotFoundException("Pet type not found")));
	}

	private Owner findOwner(int ownerId) {
		return owners.findById(ownerId).orElseThrow(() -> new NotFoundException("Owner not found"));
	}

	private Pet findPet(Owner owner, int petId) {
		return owner.getPets()
			.stream()
			.filter(p -> p.getId() == petId)
			.findFirst()
			.orElseThrow(() -> new NotFoundException("Pet not found"));
	}

}

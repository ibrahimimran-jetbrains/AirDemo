package org.airdemo.petclinic.owner;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "visits")
public class Visit {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;

	@NotNull
	@Column(name = "visit_date")
	private LocalDate date;

	@NotBlank
	private String description;

	@JsonIgnore
	@ManyToOne
	@JoinColumn(name = "pet_id")
	private Pet pet;

	public Integer getId() { return id; }
	public void setId(Integer id) { this.id = id; }
	public LocalDate getDate() { return date; }
	public void setDate(LocalDate date) { this.date = date; }
	public String getDescription() { return description; }
	public void setDescription(String description) { this.description = description; }
	public Pet getPet() { return pet; }
	public void setPet(Pet pet) { this.pet = pet; }

}

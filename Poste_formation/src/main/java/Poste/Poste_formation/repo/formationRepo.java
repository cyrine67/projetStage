package Poste.Poste_formation.repo;

import Poste.Poste_formation.model.formation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface formationRepo extends JpaRepository<formation, Integer> {

    void deleteFormationById(Integer id);

    formation findFormationById(int id);
}

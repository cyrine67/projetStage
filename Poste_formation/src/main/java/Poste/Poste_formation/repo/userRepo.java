package Poste.Poste_formation.repo;

import Poste.Poste_formation.model.user;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface userRepo extends JpaRepository<user, Integer> {

    void deleteUserById(int id);

    user findUserById(int id);

    List<user> findUserByRole(String role);

    user findUserByEmailAndPassword(String email, String password);

}

package Poste.Poste_formation.service;

import Poste.Poste_formation.model.user;
import Poste.Poste_formation.repo.userRepo;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class userService {
    private final userRepo userRepo;

    @Autowired
    public userService(userRepo userRepo) {
        this.userRepo = userRepo;
    }

    public user adduser(user user) {
        return userRepo.save(user);
    }

    public List<user> findAlluser() {
        return userRepo.findAll();
    }

    public user updateuser(user user) {
        return userRepo.save(user);
    }

    public user finduserById(int id) {
        return userRepo.findUserById(id);
    }
    @Transactional
    public void deleteuser(int id) {
        userRepo.deleteUserById(id);
    }

    public List<user> findUsersByRole(String role) {
        return userRepo.findUserByRole(role);
    }

    public user findUserByEmailAndPassword(String email, String password)
    {
        return userRepo.findUserByEmailAndPassword(email, password);
    }

}
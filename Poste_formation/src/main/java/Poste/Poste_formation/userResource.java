package Poste.Poste_formation;

import Poste.Poste_formation.model.user;
import Poste.Poste_formation.service.userService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/user")
public class userResource {

    private final userService userService;

    public userResource(userService userService)
    {
        this.userService = userService;
    }

    @GetMapping("/all")
    public ResponseEntity<List<user>> getAllusers()
    {
        List<user> users = userService.findAlluser();
        return new ResponseEntity<>(users, HttpStatus.OK);
    }

    @GetMapping("/find/{id}")
    public ResponseEntity<user> getUserById(@PathVariable("id")int id)
    {
        user user = userService.finduserById(id);
        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    @GetMapping("/login/{email}/{password}")
    public ResponseEntity<user> findUserByEmailAndPassword(
            @PathVariable("email") String email,
            @PathVariable("password") String password) {
        user user = userService.findUserByEmailAndPassword(email, password);
        if (user != null) {
            return new ResponseEntity<>(user, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }


    @PostMapping("/add")
    public ResponseEntity<user> adduser(@RequestBody user user)
    {
        user new_user = userService.adduser(user);
        return new ResponseEntity<>(new_user, HttpStatus.CREATED);
    }

    @PostMapping("/update")
    public ResponseEntity<user> updateUser(@RequestBody user user)
    {
        user new_user = userService.updateuser(user);
        return new ResponseEntity<>(new_user, HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable("id")int id)
    {
        userService.deleteuser(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    public userService getuserService() {
        return userService;
    }

    @GetMapping("/all/{role}")
    public ResponseEntity<List<user>> getAllUsersByRole(@PathVariable("role") String role) {
        List<user> users = userService.findUsersByRole(role);
        return new ResponseEntity<>(users, HttpStatus.OK);
    }
}

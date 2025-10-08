package Poste.Poste_formation;

import Poste.Poste_formation.model.formation;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import Poste.Poste_formation.service.formationService;

import java.util.List;

@RestController
@RequestMapping("/formation")
public class formationResource {

    private final formationService formationService;

    public formationResource(formationService formationService)
    {
        this.formationService = formationService;
    }

    @GetMapping("/all")
    public ResponseEntity<List<formation>> getAllFomrations()
    {
        List<formation> formations = formationService.findAllFormation();
        return new ResponseEntity<>(formations, HttpStatus.OK);
    }

    @GetMapping("/find/{id}")
    public ResponseEntity<formation> getFormationById(@PathVariable("id")int id)
    {
        formation formation = formationService.findFormationById(id);
        return new ResponseEntity<>(formation, HttpStatus.OK);
    }



    @PostMapping("/add")
    public ResponseEntity<formation> addFormation(@RequestBody formation formation)
    {
      formation new_formation = formationService.addFormation(formation);
      return new ResponseEntity<>(new_formation, HttpStatus.CREATED);
    }

    @PostMapping("/update")
    public ResponseEntity<formation> updateFormation(@RequestBody formation formation)
    {
        formation new_formation = formationService.updateFormation(formation);
        return new ResponseEntity<>(new_formation, HttpStatus.OK);
    }

    @PostMapping("/delete/{id}")
    public ResponseEntity<?> deleteFormation(@PathVariable("id")int id)
    {
       formationService.deleteFormation(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }



    public formationService getFormationService() {
        return formationService;
    }
}

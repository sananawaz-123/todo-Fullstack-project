package com.example.todo;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin("http://localhost:3000")
public class TodoController {

    private final TodoRepo repo;

    public TodoController(TodoRepo repo) {
        this.repo = repo;
    }

    @PostMapping
    public Todo addTodo(@Valid @RequestBody Todo todo) {
        return repo.save(todo);
    }

    @GetMapping
    public List<Todo> getTodos() {
        return repo.findAll();
    }

    @PutMapping("/{id}")
    public Todo updateTodo(@PathVariable Long id, @RequestBody Todo newTodo) {
        Todo oldTodo = repo.findById(id).orElseThrow();

        oldTodo.setTitle(newTodo.getTitle());
        oldTodo.setDescription(newTodo.getDescription());
        oldTodo.setCompleted(newTodo.isCompleted());

        return repo.save(oldTodo);
    }

    @DeleteMapping("/{id}")
    public void deleteTodo(@PathVariable Long id) {
        repo.deleteById(id);
    }
}

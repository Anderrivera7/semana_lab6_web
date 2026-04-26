import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();

// listar posts
router.get("/posts", postController.getAll);

// formulario nuevo post
router.get("/posts/new", postController.createForm);

// guardar nuevo post
router.post("/posts", postController.store);

// formulario editar post
router.get("/posts/edit/:id", postController.editForm);

// actualizar post
router.post("/posts/update/:id", postController.update);

// eliminar post
router.post("/posts/delete/:id", postController.deletePost);

export default router;
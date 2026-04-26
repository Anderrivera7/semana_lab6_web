import postService from "../services/postService.js";
import userRepository from "../repositories/userRepository.js";

class PostController {
    async getAll(req, res) {
        try {
            const posts = await postService.getPosts();
            res.render("posts/index", { posts });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async createForm(req, res) {
        try {
            const users = await userRepository.findAll();
            res.render("posts/create", { users });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async store(req, res) {
        try {
            const { title, content, hashtags, imageUrl, user } = req.body;

            await postService.createPost(user, {
                title,
                content,
                hashtags: hashtags ? hashtags.split(",").map(tag => tag.trim()) : [],
                imageUrl
            });

            res.redirect("/posts");
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async editForm(req, res) {
        try {
            const post = await postService.getPostById(req.params.id);
            const users = await userRepository.findAll();

            res.render("posts/edit", { post, users });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async update(req, res) {
        try {
            const { title, content, hashtags, imageUrl, user } = req.body;

            await postService.updatePost(req.params.id, {
                title,
                content,
                hashtags: hashtags ? hashtags.split(",").map(tag => tag.trim()) : [],
                imageUrl,
                user
            });

            res.redirect("/posts");
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async deletePost(req, res) {
        try {
            await postService.deletePost(req.params.id);
            res.redirect("/posts");
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

export default new PostController();
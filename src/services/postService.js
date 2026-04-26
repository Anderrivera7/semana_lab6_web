import postRepository from "../repositories/postRepository.js";

class PostService {
    async createPost(userId, postData) {
        return await postRepository.create({
            ...postData,
            user: userId
        });
    }

    async getPosts() {
        return await postRepository.findAll();
    }

    async getPostById(id) {
        return await postRepository.findById(id);
    }

    async updatePost(id, postData) {
        return await postRepository.update(id, postData);
    }

    async deletePost(id) {
        return await postRepository.delete(id);
    }
}

export default new PostService();
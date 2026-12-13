import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto.js';

@Injectable()
export class PostsService {
  private posts: Array<{ id: number; message: string; createdAt: string }> = [];
  private nextId = 1;

  create(createPostDto: CreatePostDto) {
    const post = {
      id: this.nextId++,
      message: createPostDto.message,
      createdAt: new Date().toISOString(),
    };

    this.posts.push(post);

    return {
      status: 'ok',
      response: `รับข้อความแล้ว: "${post.message}"`,
      data: post,
    };
  }

  findAll() {
    return this.posts;
  }
}

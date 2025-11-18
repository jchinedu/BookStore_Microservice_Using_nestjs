import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BookDto } from './dto/book.dto';

@Injectable()
export class BooksService {
  private books: BookDto[] = [
    {
      id: 1,
      title: 'title 1',
      author: 'author 1',
      rating: 4.5,
    },
    {
      id: 2,
      title: 'title 2',
      author: 'author 2',
      rating: 4.0,
    },
  ];


  create(createBookDto: CreateBookDto) {
    const newBook: BookDto = {
      id: this.books.length + 1,
      ...createBookDto,
    };
    this.books.push(newBook);
    return newBook;
  }


  findAll() {
    return this.books;
  }

  findOne(id: number) {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return book;
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    const book = this.findOne(id);

    const updatedBook = { ...book, ...updateBookDto };
    this.books = this.books.map((b) => (b.id === id ? updatedBook : b));

    return updatedBook;
  }

  remove(id: number) {
    const book = this.findOne(id);
    this.books = this.books.filter((b) => b.id !== id);
    return { message: `Book with ID ${id} removed`, book };
  }
}

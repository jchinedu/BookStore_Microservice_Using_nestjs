import { Injectable } from '@nestjs/common';

interface userdto {
  id: number;
  firstname: string;
  lastname: string;
  age: number;
}

@Injectable()
export class UsersService {
  private users: userdto[]= [
    {
      id: 1,
      firstname: 'John',
      lastname: 'Doe',
      age: 25,
    },
    {
      id: 2,
      firstname: 'Jane',
      lastname: 'Smith',
      age: 24,
    },
  ];

  findAll() {
    return this.users;
  }
}

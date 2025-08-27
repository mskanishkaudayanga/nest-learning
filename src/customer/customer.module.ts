import { Module } from "@nestjs/common";
import { BookController } from "src/book/book.controller";
import { BookService } from "src/book/book.service";

@Module({
  imports: [],
  controllers: [BookController],
  providers: [BookService],
})
export class CustomerModule {}

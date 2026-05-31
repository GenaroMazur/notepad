import RepositoryInterface from "../../shared/interfaces/Repository.interface";
import Note from "../entity/Note";

export interface NoteRepositoryInterface extends RepositoryInterface<Note> {
}
export default interface RepositoryInterface<T> {
    save(entity: T): Promise<T>;

    findById(id: string): Promise<T | null>;

    delete(id: string | T): Promise<void>;
}
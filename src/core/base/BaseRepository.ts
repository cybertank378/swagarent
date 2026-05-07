//Files: src/core/base/BaseRepository.ts

// src/core/base/BaseRepository.ts

export interface BaseRepository<
    TEntity,
    TFindByIdDTO,
    TCreateDTO,
    TUpdateDTO,
    TDeleteDTO,
> {
  findById(
      dto: TFindByIdDTO
  ): Promise<TEntity | null>;

  findAll(): Promise<
      ReadonlyArray<TEntity>
  >;

  create(
      dto: TCreateDTO
  ): Promise<TEntity>;

  update(
      dto: TUpdateDTO
  ): Promise<TEntity>;

  delete(
      dto: TDeleteDTO
  ): Promise<void>;
}

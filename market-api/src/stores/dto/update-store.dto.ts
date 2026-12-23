import { PartialType } from '@nestjs/swagger';
import { CreateStoreDto } from './create-store.dto.js';

// Mesmos campos do CreateStoreDto, todos opcionais (usado no PATCH).
export class UpdateStoreDto extends PartialType(CreateStoreDto, {
  skipNullProperties: false,
}) {}

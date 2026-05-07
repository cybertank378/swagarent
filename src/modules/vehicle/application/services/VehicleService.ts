//Files: src/modules/vehicle/application/services/VehicleService.ts

import { BaseService } from "@/core/base/BaseService";

import { Result } from "@/core/base/Result";

import { StorageInterface } from "@/shared/storage/interfaces/StorageInterface";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

import {
    CreateVehicleRequestDTO,
    UpdateVehicleRequestDTO,
    DeleteVehicleRequestDTO,
    FindVehicleByIdRequestDTO,
    FindVehicleBySlugRequestDTO,
    CreateVehicleGalleryRequestDTO,
    DeleteVehicleGalleryRequestDTO,
    CreateVehicleFaqRequestDTO,
    UpdateVehicleFaqRequestDTO,
    DeleteVehicleFaqRequestDTO,
    CreateVehicleTermRequestDTO,
    UpdateVehicleTermRequestDTO,
    DeleteVehicleTermRequestDTO,
    CreateVehicleExcludedRequestDTO,
    UpdateVehicleExcludedRequestDTO,
    DeleteVehicleExcludedRequestDTO,
    UploadVehicleBannerRequestDTO,
    UploadVehicleGalleryRequestDTO,
    UpdateVehicleFeaturedRequestDTO,
    UpdateVehicleStatusRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

import {
    CreateVehicleResponseDTO,
    DeleteVehicleResponseDTO,
    UpdateVehicleResponseDTO,
    VehicleDetailResponseDTO,
    VehicleExcludedResponseDTO,
    VehicleFaqResponseDTO,
    VehicleGalleryResponseDTO,
    VehicleResponseDTO,
    VehicleTermResponseDTO,
    UploadVehicleImageResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

import {
    CreateVehicleUseCase,
    UpdateVehicleUseCase,
    DeleteVehicleUseCase,
    FindAllVehiclesUseCase,
    FindVehicleByIdUseCase,
    FindVehicleBySlugUseCase,
    UploadVehicleBannerUseCase,
    UploadVehicleGalleryUseCase,
    CreateVehicleGalleryUseCase,
    DeleteVehicleGalleryUseCase,
    CreateVehicleFaqUseCase,
    UpdateVehicleFaqUseCase,
    DeleteVehicleFaqUseCase,
    CreateVehicleTermUseCase,
    UpdateVehicleTermUseCase,
    DeleteVehicleTermUseCase,
    CreateVehicleExcludedUseCase,
    UpdateVehicleExcludedUseCase,
    DeleteVehicleExcludedUseCase,
} from "@/modules/vehicle/application/usecase";

export class VehicleService extends BaseService {
    private readonly createVehicleUseCase:
        CreateVehicleUseCase;

    private readonly updateVehicleUseCase:
        UpdateVehicleUseCase;

    private readonly deleteVehicleUseCase:
        DeleteVehicleUseCase;

    private readonly findAllVehiclesUseCase:
        FindAllVehiclesUseCase;

    private readonly findVehicleByIdUseCase:
        FindVehicleByIdUseCase;

    private readonly findVehicleBySlugUseCase:
        FindVehicleBySlugUseCase;

    private readonly uploadVehicleBannerUseCase:
        UploadVehicleBannerUseCase;

    private readonly uploadVehicleGalleryUseCase:
        UploadVehicleGalleryUseCase;

    private readonly createVehicleGalleryUseCase:
        CreateVehicleGalleryUseCase;

    private readonly deleteVehicleGalleryUseCase:
        DeleteVehicleGalleryUseCase;

    private readonly createVehicleFaqUseCase:
        CreateVehicleFaqUseCase;

    private readonly updateVehicleFaqUseCase:
        UpdateVehicleFaqUseCase;

    private readonly deleteVehicleFaqUseCase:
        DeleteVehicleFaqUseCase;

    private readonly createVehicleTermUseCase:
        CreateVehicleTermUseCase;

    private readonly updateVehicleTermUseCase:
        UpdateVehicleTermUseCase;

    private readonly deleteVehicleTermUseCase:
        DeleteVehicleTermUseCase;

    private readonly createVehicleExcludedUseCase:
        CreateVehicleExcludedUseCase;

    private readonly updateVehicleExcludedUseCase:
        UpdateVehicleExcludedUseCase;

    private readonly deleteVehicleExcludedUseCase:
        DeleteVehicleExcludedUseCase;

    constructor(
        repository: VehicleRepositoryInterface,

        storage: StorageInterface,
    ) {
        super();

        this.createVehicleUseCase =
            new CreateVehicleUseCase(
                repository,
            );

        this.updateVehicleUseCase =
            new UpdateVehicleUseCase(
                repository,
            );

        this.deleteVehicleUseCase =
            new DeleteVehicleUseCase(
                repository,
                storage,
            );

        this.findAllVehiclesUseCase =
            new FindAllVehiclesUseCase(
                repository,
            );

        this.findVehicleByIdUseCase =
            new FindVehicleByIdUseCase(
                repository,
            );

        this.findVehicleBySlugUseCase =
            new FindVehicleBySlugUseCase(
                repository,
            );

        this.uploadVehicleBannerUseCase =
            new UploadVehicleBannerUseCase(
                storage,
            );

        this.uploadVehicleGalleryUseCase =
            new UploadVehicleGalleryUseCase(
                repository,
                storage,
            );

        this.createVehicleGalleryUseCase =
            new CreateVehicleGalleryUseCase(
                repository,
            );

        this.deleteVehicleGalleryUseCase =
            new DeleteVehicleGalleryUseCase(
                repository,
            );

        this.createVehicleFaqUseCase =
            new CreateVehicleFaqUseCase(
                repository,
            );

        this.updateVehicleFaqUseCase =
            new UpdateVehicleFaqUseCase(
                repository,
            );

        this.deleteVehicleFaqUseCase =
            new DeleteVehicleFaqUseCase(
                repository,
            );

        this.createVehicleTermUseCase =
            new CreateVehicleTermUseCase(
                repository,
            );

        this.updateVehicleTermUseCase =
            new UpdateVehicleTermUseCase(
                repository,
            );

        this.deleteVehicleTermUseCase =
            new DeleteVehicleTermUseCase(
                repository,
            );

        this.createVehicleExcludedUseCase =
            new CreateVehicleExcludedUseCase(
                repository,
            );

        this.updateVehicleExcludedUseCase =
            new UpdateVehicleExcludedUseCase(
                repository,
            );

        this.deleteVehicleExcludedUseCase =
            new DeleteVehicleExcludedUseCase(
                repository,
            );
    }

    /* =====================================================
     VEHICLE
    ===================================================== */

    findAll(): Promise<
        Result<
            ReadonlyArray<VehicleResponseDTO>
        >
    > {
        return this.execute(() =>
            this.findAllVehiclesUseCase.execute(),
        );
    }

    findById(
        request: FindVehicleByIdRequestDTO,
    ): Promise<
        Result<
            VehicleDetailResponseDTO | null
        >
    > {
        return this.execute(() =>
            this.findVehicleByIdUseCase.execute(
                request,
            ),
        );
    }

    findBySlug(
        request: FindVehicleBySlugRequestDTO,
    ): Promise<
        Result<
            VehicleDetailResponseDTO | null
        >
    > {
        return this.execute(() =>
            this.findVehicleBySlugUseCase.execute(
                request,
            ),
        );
    }

    createVehicle(
        request: CreateVehicleRequestDTO,
    ): Promise<
        Result<CreateVehicleResponseDTO>
    > {
        return this.execute(() =>
            this.createVehicleUseCase.execute(
                request,
            ),
        );
    }

    updateVehicle(
        request: UpdateVehicleRequestDTO,
    ): Promise<
        Result<UpdateVehicleResponseDTO>
    > {
        return this.execute(() =>
            this.updateVehicleUseCase.execute(
                request,
            ),
        );
    }

    deleteVehicle(
        request: DeleteVehicleRequestDTO,
    ): Promise<
        Result<DeleteVehicleResponseDTO>
    > {
        return this.execute(() =>
            this.deleteVehicleUseCase.execute(
                request,
            ),
        );
    }

    updateStatus(
        request: UpdateVehicleStatusRequestDTO,
    ): Promise<
        Result<UpdateVehicleResponseDTO>
    > {
        return this.execute(() =>
            this.updateVehicleUseCase.execute(
                {
                    id: request.id,

                    status:
                    request.status,
                } as UpdateVehicleRequestDTO,
            ),
        );
    }

    updateFeatured(
        request: UpdateVehicleFeaturedRequestDTO,
    ): Promise<
        Result<UpdateVehicleResponseDTO>
    > {
        return this.execute(() =>
            this.updateVehicleUseCase.execute(
                {
                    id: request.id,

                    isFeatured:
                    request.isFeatured,
                } as UpdateVehicleRequestDTO,
            ),
        );
    }

    /* =====================================================
     GALLERY
    ===================================================== */

    createGallery(
        request: CreateVehicleGalleryRequestDTO,
    ): Promise<
        Result<VehicleGalleryResponseDTO>
    > {
        return this.execute(() =>
            this.createVehicleGalleryUseCase.execute(
                request,
            ),
        );
    }

    deleteGallery(
        request: DeleteVehicleGalleryRequestDTO,
    ): Promise<Result<void>> {
        return this.execute(() =>
            this.deleteVehicleGalleryUseCase.execute(
                request,
            ),
        );
    }

    /* =====================================================
     FAQ
    ===================================================== */

    createFaq(
        request: CreateVehicleFaqRequestDTO,
    ): Promise<
        Result<VehicleFaqResponseDTO>
    > {
        return this.execute(() =>
            this.createVehicleFaqUseCase.execute(
                request,
            ),
        );
    }

    updateFaq(
        request: UpdateVehicleFaqRequestDTO,
    ): Promise<
        Result<VehicleFaqResponseDTO>
    > {
        return this.execute(() =>
            this.updateVehicleFaqUseCase.execute(
                request,
            ),
        );
    }

    deleteFaq(
        request: DeleteVehicleFaqRequestDTO,
    ): Promise<Result<void>> {
        return this.execute(() =>
            this.deleteVehicleFaqUseCase.execute(
                request,
            ),
        );
    }

    /* =====================================================
     TERM
    ===================================================== */

    createTerm(
        request: CreateVehicleTermRequestDTO,
    ): Promise<
        Result<VehicleTermResponseDTO>
    > {
        return this.execute(() =>
            this.createVehicleTermUseCase.execute(
                request,
            ),
        );
    }

    updateTerm(
        request: UpdateVehicleTermRequestDTO,
    ): Promise<
        Result<VehicleTermResponseDTO>
    > {
        return this.execute(() =>
            this.updateVehicleTermUseCase.execute(
                request,
            ),
        );
    }

    deleteTerm(
        request: DeleteVehicleTermRequestDTO,
    ): Promise<Result<void>> {
        return this.execute(() =>
            this.deleteVehicleTermUseCase.execute(
                request,
            ),
        );
    }

    /* =====================================================
     EXCLUDED
    ===================================================== */

    createExcluded(
        request: CreateVehicleExcludedRequestDTO,
    ): Promise<
        Result<VehicleExcludedResponseDTO>
    > {
        return this.execute(() =>
            this.createVehicleExcludedUseCase.execute(
                request,
            ),
        );
    }

    updateExcluded(
        request: UpdateVehicleExcludedRequestDTO,
    ): Promise<
        Result<VehicleExcludedResponseDTO>
    > {
        return this.execute(() =>
            this.updateVehicleExcludedUseCase.execute(
                request,
            ),
        );
    }

    deleteExcluded(
        request: DeleteVehicleExcludedRequestDTO,
    ): Promise<Result<void>> {
        return this.execute(() =>
            this.deleteVehicleExcludedUseCase.execute(
                request,
            ),
        );
    }

    /* =====================================================
     UPLOAD
    ===================================================== */

    uploadBanner(
        request: UploadVehicleBannerRequestDTO,
    ): Promise<
        Result<UploadVehicleImageResponseDTO>
    > {
        return this.execute(() =>
            this.uploadVehicleBannerUseCase.execute(
                request,
            ),
        );
    }

    uploadGallery(
        request: UploadVehicleGalleryRequestDTO,
    ): Promise<
        Result<UploadVehicleImageResponseDTO>
    > {
        return this.execute(() =>
            this.uploadVehicleGalleryUseCase.execute(
                request,
            ),
        );
    }
}
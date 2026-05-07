//Files: src/modules/vehicle/infrastructure/http/VehicleController.ts

import { NextRequest } from "next/server";

import { Result } from "@/core/base/Result";

import { handleZodError } from "@/core/errors/handleZodError";

import { HttpResultHandler } from "@/core/utils/http/HttpResultHandler";

import { VehicleService } from "@/modules/vehicle/application/services/VehicleService";

import {
    CreateVehicleSchema,
    UpdateVehicleSchema,
    DeleteVehicleSchema,
    FindVehicleByIdSchema,
    FindVehicleBySlugSchema,
    CreateVehicleGallerySchema,
    DeleteVehicleGallerySchema,
    CreateVehicleFaqSchema,
    UpdateVehicleFaqSchema,
    DeleteVehicleFaqSchema,
    CreateVehicleTermSchema,
    UpdateVehicleTermSchema,
    DeleteVehicleTermSchema,
    CreateVehicleExcludedSchema,
    UpdateVehicleExcludedSchema,
    DeleteVehicleExcludedSchema,
    UpdateVehicleStatusSchema,
    UpdateVehicleFeaturedSchema,
    UploadVehicleBannerSchema,
    UploadVehicleGallerySchema,
} from "@/modules/vehicle/infrastructure/validators/VehicleValidator";

export class VehicleController {
    constructor(
        private readonly service: VehicleService,
    ) {}

    /* =====================================================
     VEHICLE
    ===================================================== */

    async findAll(): Promise<Response> {
        try {
            const result =
                await this.service.findAll();

            return HttpResultHandler.handle(
                result,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async findById(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const id =
                request.nextUrl.searchParams.get(
                    "id",
                );

            const parsed =
                FindVehicleByIdSchema.parse(
                    {
                        id,
                    },
                );

            const result =
                await this.service.findById(
                    parsed,
                );

            return HttpResultHandler.handle(
                result,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async findBySlug(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const slug =
                request.nextUrl.searchParams.get(
                    "slug",
                );

            const parsed =
                FindVehicleBySlugSchema.parse(
                    {
                        slug,
                    },
                );

            const result =
                await this.service.findBySlug(
                    parsed,
                );

            return HttpResultHandler.handle(
                result,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async createVehicle(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                CreateVehicleSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.createVehicle(
                    body,
                );

            return HttpResultHandler.handle(
                result,
                201,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async updateVehicle(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                UpdateVehicleSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.updateVehicle(
                    body,
                );

            return HttpResultHandler.handle(
                result,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async deleteVehicle(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                DeleteVehicleSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.deleteVehicle(
                    body,
                );

            return HttpResultHandler.handle(
                result,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async updateStatus(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                UpdateVehicleStatusSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.updateStatus(
                    body,
                );

            return HttpResultHandler.handle(
                result,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async updateFeatured(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                UpdateVehicleFeaturedSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.updateFeatured(
                    body,
                );

            return HttpResultHandler.handle(
                result,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    /* =====================================================
     GALLERY
    ===================================================== */

    async createGallery(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                CreateVehicleGallerySchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.createGallery(
                    body,
                );

            return HttpResultHandler.handle(
                result,
                201,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async deleteGallery(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                DeleteVehicleGallerySchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.deleteGallery(
                    body,
                );

            return HttpResultHandler.handle(
                Result.ok(result),
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    /* =====================================================
     FAQ
    ===================================================== */

    async createFaq(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                CreateVehicleFaqSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.createFaq(
                    body,
                );

            return HttpResultHandler.handle(
                result,
                201,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async updateFaq(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                UpdateVehicleFaqSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.updateFaq(
                    body,
                );

            return HttpResultHandler.handle(
                result,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async deleteFaq(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                DeleteVehicleFaqSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.deleteFaq(
                    body,
                );

            return HttpResultHandler.handle(
                Result.ok(result),
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    /* =====================================================
     TERM
    ===================================================== */

    async createTerm(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                CreateVehicleTermSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.createTerm(
                    body,
                );

            return HttpResultHandler.handle(
                result,
                201,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async updateTerm(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                UpdateVehicleTermSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.updateTerm(
                    body,
                );

            return HttpResultHandler.handle(
                result,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async deleteTerm(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                DeleteVehicleTermSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.deleteTerm(
                    body,
                );

            return HttpResultHandler.handle(
                Result.ok(result),
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    /* =====================================================
     EXCLUDED
    ===================================================== */

    async createExcluded(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                CreateVehicleExcludedSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.createExcluded(
                    body,
                );

            return HttpResultHandler.handle(
                result,
                201,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async updateExcluded(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                UpdateVehicleExcludedSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.updateExcluded(
                    body,
                );

            return HttpResultHandler.handle(
                result,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async deleteExcluded(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const body =
                DeleteVehicleExcludedSchema.parse(
                    await request.json(),
                );

            const result =
                await this.service.deleteExcluded(
                    body,
                );

            return HttpResultHandler.handle(
                Result.ok(result),
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    /* =====================================================
     UPLOAD
    ===================================================== */

    async uploadBanner(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const formData =
                await request.formData();

            const parsed =
                UploadVehicleBannerSchema.parse(
                    {
                        file:
                            formData.get(
                                "file",
                            ),
                    },
                );

            const result =
                await this.service.uploadBanner(
                    parsed,
                );

            return HttpResultHandler.handle(
                result,
                201,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }

    async uploadGallery(
        request: NextRequest,
    ): Promise<Response> {
        try {
            const formData =
                await request.formData();

            const parsed =
                UploadVehicleGallerySchema.parse(
                    {
                        vehicleId:
                            formData.get(
                                "vehicleId",
                            ),

                        file:
                            formData.get(
                                "file",
                            ),

                        sortOrder:
                            formData.get(
                                "sortOrder",
                            ),
                    },
                );

            const result =
                await this.service.uploadGallery(
                    parsed,
                );

            return HttpResultHandler.handle(
                result,
                201,
            );
        } catch (error) {
            return handleZodError(
                error,
            );
        }
    }
}

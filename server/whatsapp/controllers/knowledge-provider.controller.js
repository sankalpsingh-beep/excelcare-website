import { getHospitalKnowledge, getHospitalKnowledgeByCategory, getVerifiedHospitalKnowledge } from "../services/hospital-knowledge.service.js";
import { whatsappService } from "../whatsapp.service.js";
import { HttpError } from "./http.js";

export function createKnowledgeProviderController(http) {
  const { asyncHandler, success } = http;
  const knowledge = {
    specialities: (_req, res) =>
      success(res, getHospitalKnowledgeByCategory("speciality")),
    doctors: (_req, res) => success(res, getVerifiedHospitalKnowledge("doctor")),
    doctor: (req, res) => {
      const doctor = getVerifiedHospitalKnowledge("doctor").find(
        (record) => record.id === req.params.id
      );
      if (!doctor) {
        throw new HttpError(404, "DOCTOR_NOT_FOUND", "Verified doctor not found");
      }
      return success(res, doctor);
    },
    services: (_req, res) =>
      success(res, getHospitalKnowledgeByCategory("service")),
    diagnostics: (_req, res) =>
      success(res, getHospitalKnowledgeByCategory("diagnostic")),
    homeServices: (_req, res) =>
      success(res, getHospitalKnowledgeByCategory("home_service")),
    locations: (_req, res) =>
      success(res, getHospitalKnowledgeByCategory("location")),
    links: (_req, res) =>
      success(res, getHospitalKnowledgeByCategory("link")),
    configured: (_req, res) => success(res, getHospitalKnowledge()),
  };

  const provider = {
    health: asyncHandler(async (_req, res) => {
      await whatsappService.getToken();
      success(res, { providerAuthentication: "healthy" });
    }),
    testAuth: asyncHandler(async (_req, res) => {
      await whatsappService.login();
      success(res, { authenticated: true });
    }),
    templates: asyncHandler(async (_req, res) =>
      success(res, await whatsappService.getTemplates())
    ),
    balance: asyncHandler(async (_req, res) =>
      success(res, await whatsappService.getBalance())
    ),
  };

  return { knowledge, provider };
}

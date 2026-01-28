import Ticket from "../models/Ticket.js";
import { sendMail } from "../services/mail.service.js";
import { ticketCreatedTemplate } from "../utils/emailTemplates.js";
import { ENV } from "../config/env.js";

export const createTicket = async (req, res) => {
  const ticket = await Ticket.create({
    ...req.body,
    createdBy: req.user.id
  });

  await sendMail(
    req.user.email,
    "Ticket Created",
    ticketCreatedTemplate(ticket)
  );

  await sendMail(
    ENV.ADMIN_MAIL,
    "New Ticket Raised",
    ticketCreatedTemplate(ticket)
  );

  res.json(ticket);
};

export const getMyTickets = async (req, res) => {
  const tickets = await Ticket.find({
    createdBy: req.user.id
  });
  res.json(tickets);
};

export const getAllTickets = async (req, res) => {
  const tickets = await Ticket.find().populate("createdBy");
  res.json(tickets);
};

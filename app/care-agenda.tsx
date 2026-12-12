"use client";

import { useState } from "react";
import { BellRing, CalendarDays, Check } from "lucide-react";

/**
 * Demo ilustrativa do Apollun Care exibida na homepage.
 *
 * Todos os nomes, horários e status abaixo são fictícios e servem apenas
 * para demonstrar a experiência da agenda. Não representam pacientes reais
 * nem uma integração com o produto.
 */

type CareAppointmentStatus = "confirmed" | "reminder-sent" | "open";

interface CareAppointment {
  id: string;
  /** Horário de início no formato "HH:MM", usado também em <time dateTime>. */
  startsAt: string;
  durationMinutes: number;
  /** Ausente apenas quando o horário está livre (status "open"). */
  patientName?: string;
  status: CareAppointmentStatus;
}

interface CareDay {
  id: string;
  weekdayShort: string;
  weekdayLong: string;
  dayOfMonth: string;
  appointments: CareAppointment[];
}

const careWeek: CareDay[] = [
  {
    id: "segunda",
    weekdayShort: "SEG",
    weekdayLong: "Segunda-feira",
    dayOfMonth: "09",
    appointments: [
      { id: "seg-0900", startsAt: "09:00", durationMinutes: 50, status: "open" },
      { id: "seg-0930", startsAt: "09:30", durationMinutes: 50, patientName: "Marina Souza", status: "confirmed" },
      { id: "seg-1100", startsAt: "11:00", durationMinutes: 50, patientName: "Lucas Almeida", status: "reminder-sent" },
      { id: "seg-1430", startsAt: "14:30", durationMinutes: 50, patientName: "Patrícia Martins", status: "confirmed" },
    ],
  },
  {
    id: "terca",
    weekdayShort: "TER",
    weekdayLong: "Terça-feira",
    dayOfMonth: "10",
    appointments: [
      { id: "ter-0800", startsAt: "08:00", durationMinutes: 50, patientName: "Rafael Costa", status: "confirmed" },
      { id: "ter-1000", startsAt: "10:00", durationMinutes: 50, patientName: "Juliana Prado", status: "reminder-sent" },
      { id: "ter-1600", startsAt: "16:00", durationMinutes: 50, patientName: "Thiago Ramos", status: "confirmed" },
    ],
  },
  {
    id: "quarta",
    weekdayShort: "QUA",
    weekdayLong: "Quarta-feira",
    dayOfMonth: "11",
    appointments: [
      { id: "qua-0900", startsAt: "09:00", durationMinutes: 50, patientName: "Camila Ferreira", status: "reminder-sent" },
      { id: "qua-1330", startsAt: "13:30", durationMinutes: 50, status: "open" },
      { id: "qua-1500", startsAt: "15:00", durationMinutes: 50, patientName: "André Lima", status: "confirmed" },
    ],
  },
  {
    id: "quinta",
    weekdayShort: "QUI",
    weekdayLong: "Quinta-feira",
    dayOfMonth: "12",
    appointments: [
      { id: "qui-0830", startsAt: "08:30", durationMinutes: 50, patientName: "Beatriz Rocha", status: "confirmed" },
      { id: "qui-1030", startsAt: "10:30", durationMinutes: 50, patientName: "Felipe Santos", status: "confirmed" },
      { id: "qui-1700", startsAt: "17:00", durationMinutes: 50, patientName: "Larissa Mendes", status: "reminder-sent" },
    ],
  },
  {
    id: "sexta",
    weekdayShort: "SEX",
    weekdayLong: "Sexta-feira",
    dayOfMonth: "13",
    appointments: [
      { id: "sex-0900", startsAt: "09:00", durationMinutes: 50, patientName: "Gustavo Pinto", status: "reminder-sent" },
      { id: "sex-1100", startsAt: "11:00", durationMinutes: 50, patientName: "Aline Cardoso", status: "confirmed" },
      { id: "sex-1400", startsAt: "14:00", durationMinutes: 50, status: "open" },
    ],
  },
];

const statusLabels: Record<Exclude<CareAppointmentStatus, "open">, string> = {
  confirmed: "Confirmado",
  "reminder-sent": "Lembrete enviado",
};

function countAppointments(day: CareDay): number {
  return day.appointments.filter((appointment) => appointment.status !== "open").length;
}

const weeklyAppointmentCount = careWeek.reduce((total, day) => total + countAppointments(day), 0);

function initials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function appointmentCountLabel(count: number): string {
  return count === 1 ? "1 atendimento" : `${count} atendimentos`;
}

export function CareAgenda({ variant = "section" }: { variant?: "section" | "project" }) {
  const interactive = variant === "section";
  const [selectedDayId, setSelectedDayId] = useState(careWeek[0].id);
  const selectedDay = careWeek.find((day) => day.id === selectedDayId) ?? careWeek[0];
  const selectedCount = countAppointments(selectedDay);
  const openCount = selectedDay.appointments.length - selectedCount;

  return (
    <div
      className={`careAgenda careAgenda-${variant}`}
      // No card do portfólio a agenda é só uma prévia visual do que já é
      // apresentado, com interação, na seção do Apollun Care.
      aria-hidden={interactive ? undefined : true}
    >
      {interactive && (
        <>
          <div className="careAgendaHeader">
            <span className="careAgendaBrand">
              <span className="careAgendaMark" aria-hidden="true">
                <CalendarDays size={16} />
              </span>
              <strong>Apollun Care</strong>
            </span>
            <span className="careAgendaDemoBadge">Demo · dados fictícios</span>
          </div>
          <div className="careAgendaSubhead">
            <span>Agenda da semana</span>
            <strong>{appointmentCountLabel(weeklyAppointmentCount)} na semana</strong>
          </div>
        </>
      )}

      <div className="careAgendaDays" role={interactive ? "group" : undefined} aria-label={interactive ? "Escolher dia da agenda de demonstração" : undefined}>
        {careWeek.map((day) => {
          const isSelected = day.id === selectedDay.id;
          const dayContent = (
            <>
              <span className="careAgendaWeekday">{day.weekdayShort}</span>
              <strong>{day.dayOfMonth}</strong>
              <span className="careAgendaDayDots" aria-hidden="true">
                {day.appointments
                  .filter((appointment) => appointment.status !== "open")
                  .map((appointment) => (
                    <i key={appointment.id} />
                  ))}
              </span>
            </>
          );

          return interactive ? (
            <button
              key={day.id}
              type="button"
              className={`careAgendaDay${isSelected ? " isSelected" : ""}`}
              aria-pressed={isSelected}
              aria-label={`${day.weekdayLong}, dia ${day.dayOfMonth}: ${appointmentCountLabel(countAppointments(day))}`}
              onClick={() => setSelectedDayId(day.id)}
            >
              {dayContent}
            </button>
          ) : (
            <span key={day.id} className={`careAgendaDay${isSelected ? " isSelected" : ""}`}>
              {dayContent}
            </span>
          );
        })}
      </div>

      {interactive && (
        <p className="careAgendaDaySummary" aria-live="polite">
          <strong>{selectedDay.weekdayLong}</strong>
          <span>
            {appointmentCountLabel(selectedCount)}
            {openCount > 0 && ` · ${openCount === 1 ? "1 horário livre" : `${openCount} horários livres`}`}
          </span>
        </p>
      )}

      <ul className="careAgendaList" key={selectedDay.id}>
        {selectedDay.appointments.map((appointment) => {
          const isOpen = appointment.status === "open";

          return (
            <li key={appointment.id} className={`careAppointment${isOpen ? " isOpen" : ""}`}>
              <time dateTime={appointment.startsAt}>{appointment.startsAt}</time>
              <span className="careAppointmentRail" aria-hidden="true">
                <i />
              </span>
              {isOpen ? (
                <div className="careAppointmentCard careAppointmentCard-open">
                  <span className="careAppointmentOpenLabel">Horário livre</span>
                  <span className="careAppointmentMeta">{appointment.durationMinutes} min sem atendimento agendado</span>
                </div>
              ) : (
                <div className="careAppointmentCard">
                  <span className="careAppointmentAvatar" aria-hidden="true">
                    {initials(appointment.patientName ?? "")}
                  </span>
                  <span className="careAppointmentInfo">
                    <strong>{appointment.patientName}</strong>
                    <span className="careAppointmentMeta">{appointment.durationMinutes} min</span>
                  </span>
                  <span className={`careStatusChip careStatusChip-${appointment.status}`}>
                    {appointment.status === "confirmed" ? (
                      <Check size={12} aria-hidden="true" />
                    ) : (
                      <BellRing size={12} aria-hidden="true" />
                    )}
                    {statusLabels[appointment.status]}
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

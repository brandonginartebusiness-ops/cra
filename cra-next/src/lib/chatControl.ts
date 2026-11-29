export function isHumanOrStopRequest(value: string): boolean {
  const normalized = value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  return /\b(stop|unsubscribe|cancel|human|agent|person|representative|agente|humano|humana|persona|parar|pare|cancelar|baja)\b/.test(normalized)
    || /\b(not interested|no me interesa|deja de|dejame|do not contact|don't contact|quit messaging|no mas mensajes)\b/.test(normalized);
}

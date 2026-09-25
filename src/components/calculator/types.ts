export interface ApplianceRowState {
  rowId: string;
  /** id of the ApplianceDefault this row came from, if any — lets the picker grey it out. */
  templateId?: string;
  name: string;
  powerW: number;
  quantity: number;
  hoursPerDay: number;
}

export interface RowErrors {
  powerW?: string;
  quantity?: string;
  hoursPerDay?: string;
}

export function validateRow(row: ApplianceRowState): RowErrors {
  const errors: RowErrors = {};
  if (!Number.isFinite(row.powerW) || row.powerW <= 0) {
    errors.powerW = "أدخل قدرة أكبر من صفر بالواط.";
  } else if (row.powerW > 20000) {
    errors.powerW = "هذا الرقم مرتفع جدًا — تأكد من قيمة القدرة بالواط.";
  }
  if (!Number.isInteger(row.quantity) || row.quantity < 1) {
    errors.quantity = "العدد يجب أن يكون ١ على الأقل.";
  } else if (row.quantity > 100) {
    errors.quantity = "هذا العدد مرتفع جدًا — تحقق منه.";
  }
  if (!Number.isFinite(row.hoursPerDay) || row.hoursPerDay <= 0) {
    errors.hoursPerDay = "أدخل عدد ساعات أكبر من صفر.";
  } else if (row.hoursPerDay > 24) {
    errors.hoursPerDay = "لا يمكن أن تتجاوز ساعات التشغيل ٢٤ ساعة في اليوم.";
  }
  return errors;
}

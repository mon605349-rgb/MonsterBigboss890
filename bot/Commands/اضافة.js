module.exports = {
  name: 'إضافة',

  async execute(api, event) {
    const threadID = String(event.threadID);
    const body = (event.body || '').trim();

    // استخراج كل ما يأتي بعد كلمة إضافة
    let targetID = body.slice('إضافة'.length).trim();

    // إزالة علامات التنصيص إذا كتب المستخدم: إضافة "123456789"
    targetID = targetID.replace(/^["'“”]+|["'“”]+$/g, '').trim();

    if (!targetID) {
      await api.sendMessage(
        '⚠️ الصيغة الصحيحة:\nإضافة ايدي_الشخص\n\nمثال:\nإضافة 615123456789',
        threadID
      );
      return;
    }

    // التأكد من أن المعرف رقمي
    if (!/^\d+$/.test(targetID)) {
      await api.sendMessage(
        '❌ الآيدي يجب أن يحتوي على أرقام فقط.',
        threadID
      );
      return;
    }

    try {
      await api.sendMessage(
        `⏳ جاري إضافة العضو:\n${targetID}`,
        threadID
      );

      await api.addUserToGroup(targetID, threadID);

      await api.sendMessage(
        `✅ تمت إضافة العضو بنجاح.\n\nالآيدي: ${targetID}`,
        threadID
      );

      console.log(`[إضافة] تمت إضافة ${targetID} إلى المجموعة ${threadID}`);
    } catch (error) {
      console.error('[إضافة] فشل إضافة العضو:', error.message || error);

      await api.sendMessage(
        '❌ فشلت إضافة العضو.\n\nتأكد من أن:\n' +
        '• البوت لديه صلاحية إضافة أعضاء.\n' +
        '• الآيدي صحيح.\n' +
        '• الحساب يمكن إضافته إلى المجموعة.',
        threadID
      );
    }
  }
};

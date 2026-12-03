/**
 * KITE Kasaragod - Little KITEs Junior & Digital Square Qualitative Study Backend
 * Saves form rows to Google Sheets and creates Sub-District > School folders in Google Drive.
 */

const ROOT_FOLDER_NAME = "KITE_Kasaragod_Study_2026";
const SHEET_NAME = "Study_Responses";

const HEADERS = [
  "Timestamp", "visitDate", "mtName", "subDistrict", "schoolCode", "schoolName", "programs",
  "dsSystems", "dsWorking", "dsModules",
  "ds_q1_rate", "ds_q1_obs",
  "ds_q2_rate", "ds_q2_obs",
  "ds_q3_rate", "ds_q3_obs",
  "ds_q4_rate", "ds_q4_obs",
  "ds_q5_rate", "ds_q5_obs",
  "lkjStatus", "lkjStudents",
  "lkj_music_rate", "lkj_music_obs",
  "lkj_prog_rate", "lkj_prog_obs",
  "lkj_gfx_rate", "lkj_gfx_obs",
  "lkj_elec_rate", "lkj_elec_obs",
  "lkj_cyber_rate", "lkj_cyber_obs",
  "lkj_anim_rate", "lkj_anim_obs",
  "synConsumerCreator", "synBottlenecks", "synBestPractices", "followUpNeeded",
  "photoCount", "folderUrl", "photoLinks"
];

function getOrCreateFolder(parent, name) {
  const cleanName = String(name || "General").replace(/[\/\\?%*:|"<>]/g, "-").trim();
  const iter = parent.getFoldersByName(cleanName);
  return iter.hasNext() ? iter.next() : parent.createFolder(cleanName);
}

function getTargetSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#e2e8f0");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const rootFolder = getOrCreateFolder(DriveApp.getRootFolder(), ROOT_FOLDER_NAME);
    const subFolder = getOrCreateFolder(rootFolder, data.subDistrict || "Unknown_SubDistrict");
    const schoolFolderName = `${data.schoolCode || "00000"}_${(data.schoolName || "School").split("/")[0].trim()}`;
    const schoolFolder = getOrCreateFolder(subFolder, schoolFolderName);

    const savedLinks = [];
    const photos = Array.isArray(data.photos) ? data.photos : [];

    photos.forEach((p, idx) => {
      if (p.dataUrl && p.dataUrl.indexOf("base64,") !== -1) {
        const base64Str = p.dataUrl.split("base64,")[1];
        const decoded = Utilities.base64Decode(base64Str);
        const safeCaption = String(p.caption || `Proof_${idx + 1}`).replace(/[^a-zA-Z0-9_\- ]/g, "").trim();
        const fileName = `${data.schoolCode}_${safeCaption}_${idx + 1}.jpg`;
        const blob = Utilities.newBlob(decoded, "image/jpeg", fileName);
        const file = schoolFolder.createFile(blob);
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        savedLinks.push(file.getUrl());
      }
    });

    const folderUrl = schoolFolder.getUrl();
    const sheet = getTargetSheet();

    const row = [
      new Date(),
      data.visitDate || "",
      data.mtName || "",
      data.subDistrict || "",
      data.schoolCode || "",
      data.schoolName || "",
      data.programs || "",
      data.dsSystems || "",
      data.dsWorking || "",
      data.dsModules || "",
      data.ds_q1_rate || "", data.ds_q1_obs || "",
      data.ds_q2_rate || "", data.ds_q2_obs || "",
      data.ds_q3_rate || "", data.ds_q3_obs || "",
      data.ds_q4_rate || "", data.ds_q4_obs || "",
      data.ds_q5_rate || "", data.ds_q5_obs || "",
      data.lkjStatus || "",
      data.lkjStudents || "",
      data.lkj_music_rate || "", data.lkj_music_obs || "",
      data.lkj_prog_rate || "", data.lkj_prog_obs || "",
      data.lkj_gfx_rate || "", data.lkj_gfx_obs || "",
      data.lkj_elec_rate || "", data.lkj_elec_obs || "",
      data.lkj_cyber_rate || "", data.lkj_cyber_obs || "",
      data.lkj_anim_rate || "", data.lkj_anim_obs || "",
      data.synConsumerCreator || "",
      data.synBottlenecks || "",
      data.synBestPractices || "",
      data.followUpNeeded || "",
      savedLinks.length,
      folderUrl,
      savedLinks.join("\n")
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", folderUrl: folderUrl, photosSaved: savedLinks.length }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    const sheet = getTargetSheet();
    const values = sheet.getDataRange().getValues();
    if (values.length <= 1) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: "success", records: [] }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const headers = values[0];
    const records = values.slice(1).map(row => {
      const obj = {};
      headers.forEach((h, i) => { obj[h] = row[i]; });
      return obj;
    });

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", records: records }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

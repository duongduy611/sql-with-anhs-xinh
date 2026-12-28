/**
 * Cơ sở dữ liệu mẫu CMS/IST (FIS_BNK).
 * Tên bảng và cột lấy từ từ điển CMS. Dữ liệu là bản ghi giả lập, không lấy từ SIT.
 * Học viên viết SQL Oracle. Engine trong trình duyệt dịch sang SQLite rồi chạy.
 * Bấm "Khôi phục dữ liệu" bất cứ lúc nào để trở về trạng thái gốc.
 */

export const SCHEMA_SQL = `
-- ============ CẤU TRÚC BẢNG ============
CREATE TABLE IST_BRANCH (
  INSTITUTION_ID TEXT NOT NULL,
  BRANCH_ID      TEXT NOT NULL,
  BRANCH_NAME    TEXT,
  PRIMARY KEY (INSTITUTION_ID, BRANCH_ID)
);

CREATE TABLE CMS_BRANCH_EXT (
  INSTITUTION_ID TEXT NOT NULL,
  BRANCH_ID      TEXT NOT NULL,
  BRANCH_ADD     TEXT,
  BRANCH_STATUS  TEXT NOT NULL,
  ADDRESS_ID     INTEGER,
  PRIMARY KEY (INSTITUTION_ID, BRANCH_ID)
);

CREATE TABLE MASTER_ADDRESS (
  INSTITUTION_ID TEXT NOT NULL,
  ADDRESS_ID     INTEGER NOT NULL,
  ADDRESS1       TEXT,
  CITY           TEXT,
  PROVINCE_STATE TEXT,
  COUNTRY        TEXT,
  PRIMARY KEY (INSTITUTION_ID, ADDRESS_ID)
);

CREATE TABLE IST_CUSTOMER (
  INSTITUTION_ID TEXT NOT NULL,
  ENTITY_ID      TEXT NOT NULL,
  CUSTOMER_TYPE  TEXT,
  OPEN_DATE      TEXT,
  ID_NUMBER      TEXT,
  ID_TYPE        TEXT,
  PRIMARY KEY (INSTITUTION_ID, ENTITY_ID)
);

CREATE TABLE IST_CUSTOMER_EXT (
  INSTITUTION_ID TEXT NOT NULL,
  ENTITY_ID      TEXT NOT NULL,
  DOB            TEXT,
  GENDER         TEXT,
  NATIONALITY    TEXT,
  PRIMARY KEY (INSTITUTION_ID, ENTITY_ID)
);

CREATE TABLE CMS_CUSTOMER_EXT (
  ENTITY_ID            TEXT PRIMARY KEY,
  CUSTOMER_NAME        TEXT,
  CUSTOMER_GROUP_CODE  TEXT,
  CUSTOMER_STATUS      TEXT,
  WORK_EMAIL_1         TEXT,
  ADDRESS_ID           INTEGER
);

CREATE TABLE IST_ACCOUNT (
  INSTITUTION_ID     TEXT NOT NULL,
  ENTITY_ID          TEXT NOT NULL,
  LEDGER_BALANCE     REAL,
  AVAILABLE_BALANCE  REAL,
  CURRENCY_CODE      INTEGER,
  LAST_ACTIVITY_DATE TEXT,
  LAST_UPDATE_DATE   TEXT,
  PRIMARY KEY (INSTITUTION_ID, ENTITY_ID)
);

CREATE TABLE IST_CARD (
  INSTITUTION_ID     TEXT NOT NULL,
  ENTITY_ID          TEXT NOT NULL,
  EXPIRYDATE         TEXT,
  SEQ_NO             INTEGER,
  LAST_ACTIVITY_DATE TEXT,
  PRIMARY KEY (INSTITUTION_ID, ENTITY_ID)
);

CREATE TABLE IST_CMS_CARD (
  INSTITUTION_ID TEXT,
  ENTITY_ID      TEXT,
  EXPIRYDATE     TEXT,
  EMBOSSNAME     TEXT,
  CARDINDICATOR  TEXT,
  ISSUEDATE      TEXT,
  BLOCK_CODE     TEXT
);

CREATE TABLE IST_CARD_EXT (
  INSTITUTION_ID TEXT NOT NULL,
  ENTITY_ID      TEXT NOT NULL,
  PRODUCT_ID     TEXT,
  PRODUCT_CAT    TEXT,
  CARD_BIN       TEXT,
  CURRENCY_CODE  TEXT,
  ISSUE_DATE     TEXT,
  ISSUING_BRANCH TEXT,
  SELLER_ID      TEXT,
  PRIMARY KEY (INSTITUTION_ID, ENTITY_ID)
);

CREATE TABLE CMS_CARD_EXT (
  ENTITY_ID       TEXT PRIMARY KEY,
  MASKING_PAN     TEXT,
  CHANNEL         TEXT NOT NULL,
  IS_PHYSICAL     TEXT NOT NULL,
  SMS_STATUS      TEXT NOT NULL,
  DELIVERY_METHOD TEXT NOT NULL,
  TELLER_ID       TEXT NOT NULL,
  CARD_PRIMARY    TEXT
);

CREATE TABLE IST_ISS_ENTITY (
  INSTITUTION_ID TEXT NOT NULL,
  ENTITY_TYPE    TEXT NOT NULL,
  ENTITY_ID      TEXT NOT NULL,
  DESCRIPTION    TEXT,
  STATUS         TEXT,
  BRANCH_ID      TEXT,
  PRIMARY KEY (INSTITUTION_ID, ENTITY_TYPE, ENTITY_ID)
);

CREATE TABLE IST_ENTITY_REL (
  INSTITUTION_ID TEXT NOT NULL,
  ENTITY_TYPE    TEXT NOT NULL,
  ENTITY_ID      TEXT NOT NULL,
  REL_TYPE       TEXT NOT NULL,
  REL_ID         TEXT NOT NULL,
  REL_INDICATOR  TEXT,
  REL_SUBTYPE    TEXT
);

CREATE TABLE IST_STATUS (
  ENTITY_TYPE TEXT NOT NULL,
  STATUS      TEXT NOT NULL,
  NAME        TEXT,
  DESCRIPTION TEXT,
  PRIMARY KEY (ENTITY_TYPE, STATUS)
);

CREATE TABLE CMS_BIN (
  INSTITUTION_ID  TEXT NOT NULL,
  BIN             TEXT NOT NULL,
  BIN_TYPE        TEXT NOT NULL,
  BIN_DESCRIPTION TEXT,
  STATUS          TEXT NOT NULL,
  CARD_SCHEME     TEXT,
  PRIMARY KEY (INSTITUTION_ID, BIN)
);

CREATE TABLE CMS_PRODUCT (
  PRODUCT_ID          INTEGER NOT NULL,
  INSTITUTION_ID      TEXT NOT NULL,
  BIN                 TEXT NOT NULL,
  PRODUCT_CODE        TEXT NOT NULL,
  PRODUCT_DESCRIPTION TEXT,
  PRODUCT_CATEGORY    TEXT,
  PRODUCT_TYPE        TEXT,
  PRODUCT_STATUS      TEXT NOT NULL,
  CARD_PERIOD         INTEGER NOT NULL,
  PRIMARY KEY (PRODUCT_ID, INSTITUTION_ID, BIN, PRODUCT_CODE)
);

CREATE TABLE CMS_FEE_TRANSACTION (
  TRANS_ID       TEXT PRIMARY KEY,
  TOKEN_PAN      TEXT,
  CURRENCY_CODE  TEXT,
  AMOUNT         REAL,
  TRANS_DATE     TEXT,
  STATUS         TEXT,
  DESCRIPTION    TEXT,
  TELLER_ID      TEXT,
  BRANCH         TEXT,
  ACCOUNT_NUMBER TEXT,
  VAT            REAL
);

CREATE TABLE IST_CMS_ACT (
  INSTITUTION_ID TEXT,
  PAN            TEXT,
  BRANCH         TEXT,
  CARDTYPE       TEXT,
  CMS_FUNC       TEXT,
  STATUS         TEXT,
  TX_DATE        TEXT,
  USER_ID        TEXT,
  CHANNEL        TEXT,
  OLD_STATUS     TEXT
);

CREATE TABLE CMS_USER_ (
  ID                 TEXT PRIMARY KEY,
  USERNAME           TEXT NOT NULL,
  BRANCH_ID          TEXT NOT NULL,
  COST_CENTER        TEXT,
  INSTITUTION_ID     TEXT,
  ACTIVE             TEXT,
  FULL_NAME          TEXT NOT NULL,
  EMAIL              TEXT,
  IAM_EMPLOYEE_CODE  TEXT,
  USER_GROUP         TEXT,
  IAM_TELLER_ID      TEXT
);

CREATE TABLE dual (
  dummy TEXT
);
INSERT INTO dual (dummy) VALUES ('X');

-- ============ DỮ LIỆU MẪU ============
INSERT INTO IST_BRANCH (INSTITUTION_ID, BRANCH_ID, BRANCH_NAME) VALUES
  ('1', '00100', 'SGD-BAN GIAM DOC'),
  ('1', '00200', 'HA NOI-DV KHACH HANG THE NHAN'),
  ('1', '00300', 'HAI PHONG-DV KH THE NHAN'),
  ('1', '00400', 'DA NANG-DVKH THE NHAN'),
  ('1', '00500', 'BINH DINH-DICH VU KHACH HANG'),
  ('1', '00700', 'HO CHI MINH-DVKH THE NHAN'),
  ('1', '00600', 'KHANH HOA-DICH VU KHACH HANG'),
  ('1', '00800', 'VUNG TAU-DVKH THE NHAN'),
  ('1', '01100', 'CN CAN THO - DVKH THE NHAN');

INSERT INTO MASTER_ADDRESS (INSTITUTION_ID, ADDRESS_ID, ADDRESS1, CITY, PROVINCE_STATE, COUNTRY) VALUES
  ('1', 1,  '12 Tran Hung Dao',     'Ha Noi',      'Ha Noi',      'VN'),
  ('1', 2,  '88 Nguyen Hue',        'Ho Chi Minh', 'Ho Chi Minh', 'VN'),
  ('1', 3,  '21 Bach Dang',         'Da Nang',     'Da Nang',     'VN'),
  ('1', 4,  '5 Dien Bien Phu',      'Ha Noi',      'Ha Noi',      'VN'),
  ('1', 5,  '40 Lach Tray',         'Hai Phong',   'Hai Phong',   'VN'),
  ('1', 6,  '19 Le Loi',            'Ho Chi Minh', 'Ho Chi Minh', 'VN'),
  ('1', 7,  '7 Hoa Binh',           'Can Tho',     'Can Tho',     'VN'),
  ('1', 8,  '33 Cau Giay',          'Ha Noi',      'Ha Noi',      'VN'),
  ('1', 9,  '16 Nguyen Van Linh',   'Da Nang',     'Da Nang',     'VN'),
  ('1', 10, '2 Nguyen Hue',         'Ho Chi Minh', 'Ho Chi Minh', 'VN'),
  ('1', 11, '9 Kim Ma',             'Ha Noi',      'Ha Noi',      'VN'),
  ('1', 12, '55 Tran Phu',          'Hai Phong',   'Hai Phong',   'VN'),
  ('1', 13, '18 Le Duan',           'Vung Tau',    'Ba Ria Vung Tau', 'VN'),
  ('1', 14, '4 Nguyen Trai',        'Ha Noi',      'Ha Noi',      'VN'),
  ('1', 15, '27 Hung Vuong',        'Can Tho',     'Can Tho',     'VN'),
  ('1', 16, '11 Tran Hung Dao',     'Da Nang',     'Da Nang',     'VN'),
  ('1', 101, 'SGD Ha Noi',          'Ha Noi',      'Ha Noi',      'VN'),
  ('1', 102, 'CN Ha Noi',           'Ha Noi',      'Ha Noi',      'VN'),
  ('1', 103, 'CN Hai Phong',        'Hai Phong',   'Hai Phong',   'VN'),
  ('1', 104, 'CN Da Nang',          'Da Nang',     'Da Nang',     'VN'),
  ('1', 105, 'CN Binh Dinh',        'Quy Nhon',    'Binh Dinh',   'VN'),
  ('1', 106, 'CN Ho Chi Minh',      'Ho Chi Minh', 'Ho Chi Minh', 'VN'),
  ('1', 107, 'CN Vung Tau',         'Vung Tau',    'Ba Ria Vung Tau', 'VN'),
  ('1', 108, 'CN Can Tho',          'Can Tho',     'Can Tho',     'VN'),
  ('1', 109, 'CN Khanh Hoa',        'Nha Trang',   'Khanh Hoa',   'VN');

INSERT INTO CMS_BRANCH_EXT (INSTITUTION_ID, BRANCH_ID, BRANCH_ADD, BRANCH_STATUS, ADDRESS_ID) VALUES
  ('1', '00100', 'SGD Ha Noi',        'A',  101),
  ('1', '00200', 'CN Ha Noi',         'A',  102),
  ('1', '00300', 'CN Hai Phong',      'A',  103),
  ('1', '00400', 'CN Da Nang',        'A',  104),
  ('1', '00500', 'CN Binh Dinh',      'IA', 105),
  ('1', '00700', 'CN Ho Chi Minh',    'A',  106),
  ('1', '00600', 'CN Khanh Hoa',      'A',  109),
  ('1', '00800', 'CN Vung Tau',       'A',  107),
  ('1', '01100', 'CN Can Tho',        'A',  108);

INSERT INTO IST_CUSTOMER (INSTITUTION_ID, ENTITY_ID, CUSTOMER_TYPE, OPEN_DATE, ID_NUMBER, ID_TYPE) VALUES
  ('1', '1000000001', 'I', '2020-01-10', '001199012345', '01'),
  ('1', '1000000002', 'I', '2020-03-22', '001288023456', '01'),
  ('1', '1000000003', 'I', '2020-05-18', '001192034567', '01'),
  ('1', '1000000004', 'I', '2021-02-14', '001295045678', '01'),
  ('1', '1000000005', 'I', '2021-06-01', '001285056789', '01'),
  ('1', '1000000006', 'I', '2021-09-09', '001293067890', '01'),
  ('1', '1000000007', 'I', '2022-01-20', '001290078901', '01'),
  ('1', '1000000008', 'I', '2022-04-15', '001297089012', '01'),
  ('1', '1000000009', 'I', '2022-08-30', '001289090123', '01'),
  ('1', '1000000010', 'I', '2023-02-11', '001296101234', '01'),
  ('1', '1000000011', 'C', '2023-05-05', '0101234567',   '05'),
  ('1', '1000000012', 'I', '2023-07-19', '001294123456', '01'),
  ('1', '1000000013', 'I', '2023-11-02', '001291133333', '01'),
  ('1', '1000000014', 'I', '2024-01-08', '001298144444', '01'),
  ('1', '1000000015', 'I', '2024-03-12', '001292155555', '01'),
  ('1', '1000000016', 'I', '2024-06-20', '001299166666', '01');

INSERT INTO IST_CUSTOMER_EXT (INSTITUTION_ID, ENTITY_ID, DOB, GENDER, NATIONALITY) VALUES
  ('1', '1000000001', '1990-02-15', 'M', 'VN'),
  ('1', '1000000002', '1988-07-20', 'F', 'VN'),
  ('1', '1000000003', '1992-11-05', 'M', 'VN'),
  ('1', '1000000004', '1995-03-30', 'F', 'VN'),
  ('1', '1000000005', '1985-09-12', 'M', 'VN'),
  ('1', '1000000006', '1993-12-25', 'F', 'VN'),
  ('1', '1000000007', '1990-06-18', 'M', 'VN'),
  ('1', '1000000008', '1997-04-08', 'F', 'VN'),
  ('1', '1000000009', '1989-10-02', 'M', 'VN'),
  ('1', '1000000010', '1996-01-17', 'F', 'VN'),
  ('1', '1000000011', '1991-05-23', 'M', 'VN'),
  ('1', '1000000012', '1994-08-14', 'F', 'VN'),
  ('1', '1000000013', '1991-09-09', 'M', 'VN'),
  ('1', '1000000014', '1998-12-01', 'F', 'VN'),
  ('1', '1000000015', '1992-03-03', 'M', 'VN'),
  ('1', '1000000016', '1999-07-07', 'F', 'VN');

INSERT INTO CMS_CUSTOMER_EXT (ENTITY_ID, CUSTOMER_NAME, CUSTOMER_GROUP_CODE, CUSTOMER_STATUS, WORK_EMAIL_1, ADDRESS_ID) VALUES
  ('1000000001', 'Nguyen Van An',    'PRI', 'A',  'an.nguyen@email.com',  1),
  ('1000000002', 'Tran Thi Binh',    'PRI', 'A',  'binh.tran@email.com',  2),
  ('1000000003', 'Le Van Cuong',     'PRI', 'A',  'cuong.le@email.com',   3),
  ('1000000004', 'Pham Thi Dung',    'PRI', 'A',  'dung.pham@email.com',  4),
  ('1000000005', 'Hoang Van Em',     'PRI', 'A',  NULL,                   5),
  ('1000000006', 'Vu Thi Hoa',       'PRI', 'A',  'hoa.vu@email.com',     6),
  ('1000000007', 'Dang Van Khoi',    'PRI', 'A',  'khoi.dang@email.com',  7),
  ('1000000008', 'Bui Thi Lan',      'STU', 'A',  'lan.bui@email.com',    8),
  ('1000000009', 'Do Van Minh',      'PRI', 'A',  'minh.do@email.com',    9),
  ('1000000010', 'Ngo Thi Nga',      'PRI', 'A',  'nga.ngo@email.com',   10),
  ('1000000011', 'Phan Van Phu',     'BUS', 'A',  'phu.phan@email.com',  11),
  ('1000000012', 'Ly Thi Quynh',     'PRI', 'A',  NULL,                  12),
  ('1000000013', 'Nguyen Van Son',   'PRI', 'A',  'son.nguyen@email.com',13),
  ('1000000014', 'Tran Thi Tam',     'STU', 'A',  'tam.tran@email.com',  14),
  ('1000000015', 'Le Van Uy',        'PRI', 'IA', 'uy.le@email.com',     15),
  ('1000000016', 'Pham Thi Van',     'PRI', 'A',  'van.pham@email.com',  16);

INSERT INTO IST_ACCOUNT (INSTITUTION_ID, ENTITY_ID, LEDGER_BALANCE, AVAILABLE_BALANCE, CURRENCY_CODE, LAST_ACTIVITY_DATE, LAST_UPDATE_DATE) VALUES
  ('1', 'ACC0000000001', 150000000, 148000000, 704, '2024-03-20', '2024-03-20'),
  ('1', 'ACC0000000002',  25000000,  25000000, 704, '2024-04-20', '2024-04-20'),
  ('1', 'ACC0000000003', 320000000, 310000000, 704, '2024-04-15', '2024-04-15'),
  ('1', 'ACC0000000004',  12000000,  12000000, 704, '2024-02-12', '2024-02-12'),
  ('1', 'ACC0000000005',      5000,      5000, 840, '2024-04-18', '2024-04-18'),
  ('1', 'ACC0000000006',  85000000,  85000000, 704, '2024-04-01', '2024-04-01'),
  ('1', 'ACC0000000007',   4300000,   4300000, 704, '2023-12-01', '2023-12-01'),
  ('1', 'ACC0000000008', 210000000, 205000000, 704, '2024-03-25', '2024-03-25'),
  ('1', 'ACC0000000009',   9800000,   9800000, 704, '2024-04-03', '2024-04-03'),
  ('1', 'ACC0000000010',  46000000,  46000000, 704, '2024-03-08', '2024-03-08'),
  ('1', 'ACC0000000011', -15000000,         0, 704, '2024-03-10', '2024-03-10'),
  ('1', 'ACC0000000012', 178000000, 178000000, 704, '2024-04-10', '2024-04-10'),
  ('1', 'ACC0000000013',     12000,     12000, 840, '2024-01-11', '2024-01-11'),
  ('1', 'ACC0000000014',   5000000,         0, 704, '2023-05-10', '2023-05-10'),
  ('1', 'ACC0000000015',  67000000,  67000000, 704, '2024-02-02', '2024-02-02'),
  ('1', 'ACC0000000016',  33000000,  33000000, 704, '2024-03-18', '2024-03-18'),
  ('1', 'ACC0000000017',  91000000,  91000000, 704, '2022-06-01', '2022-06-01'),
  ('1', 'ACC0000000018',   8000000,   8000000, 704, '2024-04-22', '2024-04-22');

INSERT INTO IST_ISS_ENTITY (INSTITUTION_ID, ENTITY_TYPE, ENTITY_ID, DESCRIPTION, STATUS, BRANCH_ID) VALUES
  ('1', 'CUST', '1000000001', 'Normal Customer', '00', '00200'),
  ('1', 'CUST', '1000000002', 'Normal Customer', '00', '00700'),
  ('1', 'CUST', '1000000003', 'Normal Customer', '00', '00400'),
  ('1', 'CUST', '1000000004', 'Normal Customer', '00', '00200'),
  ('1', 'CUST', '1000000005', 'Normal Customer', '00', '00300'),
  ('1', 'CUST', '1000000006', 'Normal Customer', '00', '00700'),
  ('1', 'CUST', '1000000007', 'Normal Customer', '00', '01100'),
  ('1', 'CUST', '1000000008', 'Normal Customer', '00', '00200'),
  ('1', 'CUST', '1000000009', 'Normal Customer', '00', '00400'),
  ('1', 'CUST', '1000000010', 'Normal Customer', '00', '00700'),
  ('1', 'CUST', '1000000011', 'Normal Customer', '00', '00200'),
  ('1', 'CUST', '1000000012', 'Normal Customer', '00', '00300'),
  ('1', 'CUST', '1000000013', 'Normal Customer', '00', '00800'),
  ('1', 'CUST', '1000000014', 'Normal Customer', '00', '00200'),
  ('1', 'CUST', '1000000015', 'Blocked Customer','99', '01100'),
  ('1', 'CUST', '1000000016', 'Normal Customer', '00', '00400'),
  ('1', 'ACCT', 'ACC0000000001', 'Normal Account', '00', '00200'),
  ('1', 'ACCT', 'ACC0000000002', 'Normal Account', '00', '00200'),
  ('1', 'ACCT', 'ACC0000000003', 'Normal Account', '00', '00700'),
  ('1', 'ACCT', 'ACC0000000004', 'Normal Account', '00', '00400'),
  ('1', 'ACCT', 'ACC0000000005', 'Normal Account', '00', '00400'),
  ('1', 'ACCT', 'ACC0000000006', 'Normal Account', '00', '00200'),
  ('1', 'ACCT', 'ACC0000000007', 'Normal Account', '00', '00300'),
  ('1', 'ACCT', 'ACC0000000008', 'Normal Account', '00', '00700'),
  ('1', 'ACCT', 'ACC0000000009', 'Normal Account', '00', '01100'),
  ('1', 'ACCT', 'ACC0000000010', 'Normal Account', '00', '00200'),
  ('1', 'ACCT', 'ACC0000000011', 'Normal Account', '00', '00400'),
  ('1', 'ACCT', 'ACC0000000012', 'Normal Account', '00', '00700'),
  ('1', 'ACCT', 'ACC0000000013', 'Normal Account', '00', '00700'),
  ('1', 'ACCT', 'ACC0000000014', 'Blocked Account','99', '00200'),
  ('1', 'ACCT', 'ACC0000000015', 'Normal Account', '00', '00800'),
  ('1', 'ACCT', 'ACC0000000016', 'Normal Account', '00', '00200'),
  ('1', 'ACCT', 'ACC0000000017', 'Normal Account', '00', '00300'),
  ('1', 'ACCT', 'ACC0000000018', 'Normal Account', '00', '01100'),
  ('1', 'CARD', 'TKN0000000000001', 'Normal', '50', '00200'),
  ('1', 'CARD', 'TKN0000000000002', 'Normal', '50', '00400'),
  ('1', 'CARD', 'TKN0000000000003', 'Blocked HotCard', '41', '00300'),
  ('1', 'CARD', 'TKN0000000000004', 'Normal', '50', '01100'),
  ('1', 'CARD', 'TKN0000000000005', 'Normal', '50', '00400'),
  ('1', 'CARD', 'TKN0000000000006', 'Normal', '50', '00200'),
  ('1', 'CARD', 'TKN0000000000007', 'Normal', '50', '00700'),
  ('1', 'CARD', 'TKN0000000000008', 'Normal ExpiredCard', '54', '00700'),
  ('1', 'CARD', 'TKN0000000000009', 'Normal', '50', '00200'),
  ('1', 'CARD', 'TKN0000000000010', 'Normal', '50', '00700'),
  ('1', 'CARD', 'TKN0000000000011', 'Approved Emboss', '71', '00800'),
  ('1', 'CARD', 'TKN0000000000012', 'Newly Created', '70', '00200'),
  ('1', 'CARD', 'TKN0000000000013', 'Normal', '50', '00700'),
  ('1', 'CARD', 'TKN0000000000014', 'PIN Printed', '82', '00300'),
  ('1', 'CARD', 'TKN0000000000015', 'Normal', '50', '00200'),
  ('1', 'CARD', 'TKN0000000000016', 'Emboss File Created', '79', '00400');

INSERT INTO IST_CARD (INSTITUTION_ID, ENTITY_ID, EXPIRYDATE, SEQ_NO, LAST_ACTIVITY_DATE) VALUES
  ('1', 'TKN0000000000001', '2027-02-28', 1, '2024-04-20'),
  ('1', 'TKN0000000000002', '2026-06-30', 1, '2024-02-12'),
  ('1', 'TKN0000000000003', '2026-06-30', 1, '2023-12-01'),
  ('1', 'TKN0000000000004', '2028-02-28', 1, '2024-04-03'),
  ('1', 'TKN0000000000005', '2028-09-30', 1, '2024-03-10'),
  ('1', 'TKN0000000000006', '2027-01-31', 1, '2024-01-22'),
  ('1', 'TKN0000000000007', '2027-04-30', 1, '2024-04-15'),
  ('1', 'TKN0000000000008', '2024-10-31', 1, '2024-01-05'),
  ('1', 'TKN0000000000009', '2028-05-31', 1, '2024-03-08'),
  ('1', 'TKN0000000000010', '2028-03-31', 1, '2024-04-10'),
  ('1', 'TKN0000000000011', '2029-02-28', 1, '2024-02-02'),
  ('1', 'TKN0000000000012', '2028-01-31', 2, '2024-03-18'),
  ('1', 'TKN0000000000013', '2027-11-30', 1, '2024-04-18'),
  ('1', 'TKN0000000000014', '2028-06-30', 1, '2022-06-01'),
  ('1', 'TKN0000000000015', '2028-08-31', 1, '2024-04-01'),
  ('1', 'TKN0000000000016', '2027-12-31', 1, '2024-02-15');

INSERT INTO IST_CMS_CARD (INSTITUTION_ID, ENTITY_ID, EXPIRYDATE, EMBOSSNAME, CARDINDICATOR, ISSUEDATE, BLOCK_CODE) VALUES
  ('1', 'TKN0000000000001', '2027-02-28', 'NGUYEN VAN AN',  '0', '2020-02-05', NULL),
  ('1', 'TKN0000000000002', '2026-06-30', 'LE VAN CUONG',   '0', '2020-06-15', NULL),
  ('1', 'TKN0000000000003', '2026-06-30', 'HOANG VAN EM',   '0', '2021-06-20', 'L'),
  ('1', 'TKN0000000000004', '2028-02-28', 'DANG VAN KHOI',  '0', '2022-02-10', NULL),
  ('1', 'TKN0000000000005', '2028-09-30', 'DO VAN MINH',    '0', '2022-09-15', NULL),
  ('1', 'TKN0000000000006', '2027-01-31', 'NGUYEN VAN AN',  '1', '2021-01-01', NULL),
  ('1', 'TKN0000000000007', '2027-04-30', 'TRAN THI BINH',  '0', '2020-04-05', NULL),
  ('1', 'TKN0000000000008', '2024-10-31', 'VU THI HOA',     '0', '2019-10-01', NULL),
  ('1', 'TKN0000000000009', '2028-05-31', 'BUI THI LAN',    '0', '2022-05-08', NULL),
  ('1', 'TKN0000000000010', '2028-03-31', 'NGO THI NGA',    '0', '2023-03-12', NULL),
  ('1', 'TKN0000000000011', '2029-02-28', 'NGUYEN VAN SON', '0', '2024-02-02', NULL),
  ('1', 'TKN0000000000012', '2028-01-31', 'TRAN THI TAM',   '0', '2024-01-20', NULL),
  ('1', 'TKN0000000000013', '2027-11-30', 'TRAN THI BINH',  '1', '2021-11-11', NULL),
  ('1', 'TKN0000000000014', '2028-06-30', 'LY THI QUYNH',   '0', '2023-08-01', NULL),
  ('1', 'TKN0000000000015', '2028-08-31', 'PHAM THI DUNG',  '0', '2021-03-15', NULL),
  ('1', 'TKN0000000000016', '2027-12-31', 'LE VAN CUONG',   '1', '2022-12-01', NULL);

INSERT INTO IST_CARD_EXT (INSTITUTION_ID, ENTITY_ID, PRODUCT_ID, PRODUCT_CAT, CARD_BIN, CURRENCY_CODE, ISSUE_DATE, ISSUING_BRANCH, SELLER_ID) VALUES
  ('1', 'TKN0000000000001', '01', 'PRI', '97043601', '704', '2020-02-05', '00200', 'NV001'),
  ('1', 'TKN0000000000002', '01', 'PRI', '97043601', '704', '2020-06-15', '00400', 'NV003'),
  ('1', 'TKN0000000000003', '02', 'PRI', '97043602', '704', '2021-06-20', '00300', 'NV002'),
  ('1', 'TKN0000000000004', '03', 'PRI', '97043603', '704', '2022-02-10', '01100', 'NV006'),
  ('1', 'TKN0000000000005', '55', 'BUS', '97043655', '704', '2022-09-15', '00400', 'NV003'),
  ('1', 'TKN0000000000006', '01', 'PRI', '97043601', '704', '2021-01-01', '00200', 'NV001'),
  ('1', 'TKN0000000000007', '01', 'PRI', '97043601', '704', '2020-04-05', '00700', 'NV004'),
  ('1', 'TKN0000000000008', '02', 'PRI', '97043602', '704', '2019-10-01', '00700', 'NV004'),
  ('1', 'TKN0000000000009', '33', 'STU', '97043633', '704', '2022-05-08', '00200', 'NV001'),
  ('1', 'TKN0000000000010', '01', 'PRI', '97043601', '704', '2023-03-12', '00700', 'NV004'),
  ('1', 'TKN0000000000011', '04', 'PRI', '97043604', '704', '2024-02-02', '00800', 'NV005'),
  ('1', 'TKN0000000000012', '33', 'STU', '97043633', '704', '2024-01-20', '00200', 'NV001'),
  ('1', 'TKN0000000000013', '01', 'PRI', '97043601', '840', '2021-11-11', '00700', 'NV004'),
  ('1', 'TKN0000000000014', '02', 'PRI', '97043602', '704', '2023-08-01', '00300', 'NV002'),
  ('1', 'TKN0000000000015', '01', 'PRI', '97043601', '704', '2021-03-15', '00200', 'NV001'),
  ('1', 'TKN0000000000016', '03', 'PRI', '97043603', '704', '2022-12-01', '00400', 'NV003');

INSERT INTO CMS_CARD_EXT (ENTITY_ID, MASKING_PAN, CHANNEL, IS_PHYSICAL, SMS_STATUS, DELIVERY_METHOD, TELLER_ID, CARD_PRIMARY) VALUES
  ('TKN0000000000001', '970436******0001', 'CMS',  'P', 'A',  'DTB', 'NV001', NULL),
  ('TKN0000000000002', '970436******0002', 'CMS',  'P', 'IA', 'DTB', 'NV003', NULL),
  ('TKN0000000000003', '970436******0003', 'TAB',  'P', 'IA', 'DTC', 'NV002', NULL),
  ('TKN0000000000004', '970436******0004', 'CMS',  'P', 'A',  'DTB', 'NV006', NULL),
  ('TKN0000000000005', '970436******0005', 'DGBZ', 'V', 'IA', 'DTC', 'NV003', NULL),
  ('TKN0000000000006', '970436******0006', 'CMS',  'P', 'A',  'DTB', 'NV001', 'TKN0000000000001'),
  ('TKN0000000000007', '970436******0007', 'CMS',  'P', 'IA', 'DTB', 'NV004', NULL),
  ('TKN0000000000008', '970436******0008', 'TAB',  'P', 'IA', 'DTC', 'NV004', NULL),
  ('TKN0000000000009', '970436******0009', 'DGBA', 'V', 'A',  'DTC', 'NV001', NULL),
  ('TKN0000000000010', '970436******0010', 'CMS',  'P', 'IA', 'DTB', 'NV004', NULL),
  ('TKN0000000000011', '970436******0011', 'TAB',  'V', 'IA', 'DTC', 'NV005', NULL),
  ('TKN0000000000012', '970436******0012', 'CMS',  'P', 'A',  'DTB', 'NV001', NULL),
  ('TKN0000000000013', '970436******0013', 'DGBZ', 'V', 'IA', 'DTC', 'NV004', 'TKN0000000000007'),
  ('TKN0000000000014', '970436******0014', 'CMS',  'P', 'IA', 'DTB', 'NV002', NULL),
  ('TKN0000000000015', '970436******0015', 'CMS',  'P', 'A',  'DTB', 'NV001', NULL),
  ('TKN0000000000016', '970436******0016', 'TAB',  'P', 'IA', 'DTC', 'NV003', 'TKN0000000000002');

INSERT INTO IST_ENTITY_REL (INSTITUTION_ID, ENTITY_TYPE, ENTITY_ID, REL_TYPE, REL_ID, REL_INDICATOR, REL_SUBTYPE) VALUES
  ('1', 'ACCT', 'ACC0000000001', 'CUST', '1000000001', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000002', 'CUST', '1000000001', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000003', 'CUST', '1000000002', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000004', 'CUST', '1000000003', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000005', 'CUST', '1000000003', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000006', 'CUST', '1000000004', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000007', 'CUST', '1000000005', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000008', 'CUST', '1000000006', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000009', 'CUST', '1000000007', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000010', 'CUST', '1000000008', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000011', 'CUST', '1000000009', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000012', 'CUST', '1000000010', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000013', 'CUST', '1000000002', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000014', 'CUST', '1000000011', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000015', 'CUST', '1000000013', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000016', 'CUST', '1000000014', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000017', 'CUST', '1000000012', 'P', '00'),
  ('1', 'ACCT', 'ACC0000000018', 'CUST', '1000000007', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000001', 'CUST', '1000000001', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000001', 'ACCT', 'ACC0000000002', 'P', 'PRIMARY'),
  ('1', 'CARD', 'TKN0000000000002', 'CUST', '1000000003', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000002', 'ACCT', 'ACC0000000004', 'P', 'PRIMARY'),
  ('1', 'CARD', 'TKN0000000000003', 'CUST', '1000000005', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000003', 'ACCT', 'ACC0000000007', 'P', 'PRIMARY'),
  ('1', 'CARD', 'TKN0000000000004', 'CUST', '1000000007', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000004', 'ACCT', 'ACC0000000009', 'P', 'PRIMARY'),
  ('1', 'CARD', 'TKN0000000000005', 'CUST', '1000000009', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000005', 'ACCT', 'ACC0000000011', 'P', 'PRIMARY'),
  ('1', 'CARD', 'TKN0000000000006', 'CUST', '1000000001', 'S', '00'),
  ('1', 'CARD', 'TKN0000000000006', 'ACCT', 'ACC0000000002', 'S', 'SECONDARY'),
  ('1', 'CARD', 'TKN0000000000007', 'CUST', '1000000002', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000007', 'ACCT', 'ACC0000000003', 'P', 'PRIMARY'),
  ('1', 'CARD', 'TKN0000000000008', 'CUST', '1000000006', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000008', 'ACCT', 'ACC0000000008', 'P', 'PRIMARY'),
  ('1', 'CARD', 'TKN0000000000009', 'CUST', '1000000008', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000009', 'ACCT', 'ACC0000000010', 'P', 'PRIMARY'),
  ('1', 'CARD', 'TKN0000000000010', 'CUST', '1000000010', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000010', 'ACCT', 'ACC0000000012', 'P', 'PRIMARY'),
  ('1', 'CARD', 'TKN0000000000011', 'CUST', '1000000013', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000011', 'ACCT', 'ACC0000000015', 'P', 'PRIMARY'),
  ('1', 'CARD', 'TKN0000000000012', 'CUST', '1000000014', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000012', 'ACCT', 'ACC0000000016', 'P', 'PRIMARY'),
  ('1', 'CARD', 'TKN0000000000013', 'CUST', '1000000002', 'S', '00'),
  ('1', 'CARD', 'TKN0000000000013', 'ACCT', 'ACC0000000013', 'S', 'SECONDARY'),
  ('1', 'CARD', 'TKN0000000000014', 'CUST', '1000000012', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000014', 'ACCT', 'ACC0000000017', 'P', 'PRIMARY'),
  ('1', 'CARD', 'TKN0000000000015', 'CUST', '1000000004', 'P', '00'),
  ('1', 'CARD', 'TKN0000000000015', 'ACCT', 'ACC0000000006', 'P', 'PRIMARY'),
  ('1', 'CARD', 'TKN0000000000016', 'CUST', '1000000003', 'S', '00'),
  ('1', 'CARD', 'TKN0000000000016', 'ACCT', 'ACC0000000005', 'S', 'SECONDARY');

INSERT INTO IST_STATUS (ENTITY_TYPE, STATUS, NAME, DESCRIPTION) VALUES
  ('ACCT', '00', 'Normal',  'Normal Account'),
  ('ACCT', '99', 'Blocked', 'Blocked Account'),
  ('CARD', '41', 'Blocked', 'Lost HotCard'),
  ('CARD', '50', 'Normal',  'Normal'),
  ('CARD', '54', 'Expired', 'Expired Card'),
  ('CARD', '70', 'New',     'Newly Created'),
  ('CARD', '71', 'Emboss',  'Approved waiting emboss'),
  ('CARD', '79', 'PIN',     'Emboss file created'),
  ('CARD', '82', 'PIN',     'PIN printed'),
  ('CUST', '00', 'Normal',  'Normal Customer'),
  ('CUST', '99', 'Blocked', 'Blocked Customer');

INSERT INTO CMS_BIN (INSTITUTION_ID, BIN, BIN_TYPE, BIN_DESCRIPTION, STATUS, CARD_SCHEME) VALUES
  ('1', '97043601', 'D', 'BIN ghi no noi dia 01', 'A',  'NAPAS'),
  ('1', '97043602', 'D', 'BIN ghi no noi dia 02', 'A',  'NAPAS'),
  ('1', '97043603', 'D', 'BIN ghi no noi dia 03', 'A',  'NAPAS'),
  ('1', '97043604', 'D', 'BIN ghi no noi dia 04', 'A',  'NAPAS'),
  ('1', '97043633', 'D', 'BIN the sinh vien',     'A',  'NAPAS'),
  ('1', '97043655', 'D', 'BIN the doanh nghiep',  'A',  'NAPAS'),
  ('1', '97043622', 'I', 'BIN quoc te 22',        'IA', 'VISA');

INSERT INTO CMS_PRODUCT (PRODUCT_ID, INSTITUTION_ID, BIN, PRODUCT_CODE, PRODUCT_DESCRIPTION, PRODUCT_CATEGORY, PRODUCT_TYPE, PRODUCT_STATUS, CARD_PERIOD) VALUES
  (1, '1', '97043601', '01', 'The ghi no ca nhan 01', 'PRI', 'DEB', 'A',  60),
  (2, '1', '97043602', '02', 'The ghi no ca nhan 02', 'PRI', 'DEB', 'A',  60),
  (3, '1', '97043603', '03', 'The ghi no ca nhan 03', 'PRI', 'DEB', 'A',  48),
  (4, '1', '97043604', '04', 'The ghi no ca nhan 04', 'PRI', 'DEB', 'A',  60),
  (5, '1', '97043633', '33', 'The sinh vien 33',      'STU', 'DEB', 'A',  48),
  (6, '1', '97043655', '55', 'The doanh nghiep 55',   'BUS', 'DEB', 'A',  36),
  (7, '1', '97043622', '22', 'The quoc te 22',        'PRI', 'DEB', 'IA', 36);

INSERT INTO CMS_FEE_TRANSACTION (TRANS_ID, TOKEN_PAN, CURRENCY_CODE, AMOUNT, TRANS_DATE, STATUS, DESCRIPTION, TELLER_ID, BRANCH, ACCOUNT_NUMBER, VAT) VALUES
  ('FEE0001', 'TKN0000000000001', '704',  55000, '2024-01-05', 'S', 'Phi phat hanh the',     'NV001', '00200', 'ACC0000000002', 5500),
  ('FEE0002', 'TKN0000000000001', '704',  11000, '2024-01-20', 'S', 'Phi thuong nien',       'NV001', '00200', 'ACC0000000002', 1100),
  ('FEE0003', 'TKN0000000000002', '704',  55000, '2024-01-22', 'S', 'Phi phat hanh the',     'NV003', '00400', 'ACC0000000004', 5500),
  ('FEE0004', 'TKN0000000000003', '704',  22000, '2024-02-01', 'F', 'Phi SMS that bai',      'NV002', '00300', 'ACC0000000007', 2200),
  ('FEE0005', 'TKN0000000000007', '704', 110000, '2024-02-03', 'S', 'Phi phat hanh the',     'NV004', '00700', 'ACC0000000003', 11000),
  ('FEE0006', 'TKN0000000000007', '704',  11000, '2024-02-10', 'S', 'Phi thuong nien',       'NV004', '00700', 'ACC0000000003', 1100),
  ('FEE0007', 'TKN0000000000004', '704',  55000, '2024-02-12', 'S', 'Phi phat hanh the',     'NV006', '01100', 'ACC0000000009', 5500),
  ('FEE0008', 'TKN0000000000005', '704',  33000, '2024-02-15', 'S', 'Phi cap lai PIN',       'NV003', '00400', 'ACC0000000011', 3300),
  ('FEE0009', 'TKN0000000000015', '704',  55000, '2024-02-18', 'S', 'Phi phat hanh the',     'NV001', '00200', 'ACC0000000006', 5500),
  ('FEE0010', 'TKN0000000000008', '704',  11000, '2024-02-20', 'S', 'Phi thuong nien',       'NV004', '00700', 'ACC0000000008', 1100),
  ('FEE0011', 'TKN0000000000006', '704',  22000, '2024-03-01', 'S', 'Phi the phu',           'NV001', '00200', 'ACC0000000002', 2200),
  ('FEE0012', 'TKN0000000000004', '704',  11000, '2024-03-05', 'F', 'Phi SMS that bai',      'NV006', '01100', 'ACC0000000009', 1100),
  ('FEE0013', 'TKN0000000000009', '704',  33000, '2024-03-08', 'S', 'Phi sinh vien',         'NV001', '00200', 'ACC0000000010', 3300),
  ('FEE0014', 'TKN0000000000005', '704',  55000, '2024-03-10', 'S', 'Phi the doanh nghiep',  'NV003', '00400', 'ACC0000000011', 5500),
  ('FEE0015', 'TKN0000000000007', '704',  22000, '2024-03-12', 'S', 'Phi cap lai the',       'NV004', '00700', 'ACC0000000003', 2200),
  ('FEE0016', 'TKN0000000000010', '704',  55000, '2024-03-15', 'S', 'Phi phat hanh the',     'NV004', '00700', 'ACC0000000012', 5500),
  ('FEE0017', 'TKN0000000000001', '704',  11000, '2024-03-20', 'S', 'Phi SMS',               'NV001', '00200', 'ACC0000000002', 1100),
  ('FEE0018', 'TKN0000000000008', '704',  22000, '2024-03-25', 'F', 'Phi thuong nien that bai', 'NV004', '00700', 'ACC0000000008', 2200),
  ('FEE0019', 'TKN0000000000015', '704',  11000, '2024-04-01', 'S', 'Phi thuong nien',       'NV001', '00200', 'ACC0000000006', 1100),
  ('FEE0020', 'TKN0000000000004', '704',  33000, '2024-04-03', 'S', 'Phi cap lai PIN',       'NV006', '01100', 'ACC0000000009', 3300),
  ('FEE0021', 'TKN0000000000010', '704',  11000, '2024-04-10', 'S', 'Phi SMS',               'NV004', '00700', 'ACC0000000012', 1100),
  ('FEE0022', 'TKN0000000000007', '704',  11000, '2024-04-15', 'S', 'Phi SMS',               'NV004', '00700', 'ACC0000000003', 1100),
  ('FEE0023', 'TKN0000000000013', '840',     2, '2024-04-18', 'S', 'Phi the USD',           'NV004', '00700', 'ACC0000000013', 0),
  ('FEE0024', 'TKN0000000000006', '704',  11000, '2024-04-20', 'S', 'Phi SMS the phu',       'NV001', '00200', 'ACC0000000002', 1100);

INSERT INTO IST_CMS_ACT (INSTITUTION_ID, PAN, BRANCH, CARDTYPE, CMS_FUNC, STATUS, TX_DATE, USER_ID, CHANNEL, OLD_STATUS) VALUES
  ('1', 'TKN0000000000001', '00200', '01', '01', '50', '2020-02-05', 'NV001', 'CMS',  '70'),
  ('1', 'TKN0000000000003', '00300', '02', '07', '41', '2023-12-01', 'NV002', 'TAB',  '50'),
  ('1', 'TKN0000000000008', '00700', '02', '08', '54', '2024-10-31', 'NV004', 'CMS',  '50'),
  ('1', 'TKN0000000000011', '00800', '04', '13', '71', '2024-02-02', 'NV005', 'TAB',  '70'),
  ('1', 'TKN0000000000016', '00400', '03', '13', '79', '2024-02-15', 'NV003', 'TAB',  '71'),
  ('1', 'TKN0000000000006', '00200', '01', '13', '50', '2021-01-01', 'NV001', 'CMS',  '70'),
  ('1', 'TKN0000000000007', '00700', '01', '13', '50', '2020-04-05', 'NV004', 'CMS',  '70'),
  ('1', 'TKN0000000000012', '00200', '33', '13', '70', '2024-01-20', 'NV001', 'CMS',  NULL),
  ('1', 'TKN0000000000014', '00300', '02', '13', '82', '2023-08-01', 'NV002', 'CMS',  '79');

INSERT INTO CMS_USER_ (ID, USERNAME, BRANCH_ID, COST_CENTER, INSTITUTION_ID, ACTIVE, FULL_NAME, EMAIL, IAM_EMPLOYEE_CODE, USER_GROUP, IAM_TELLER_ID) VALUES
  ('U001', 'nv001', '00200', '00200', '1', 'A',  'Tran Quoc Toan', 'toan.tran@bank.local', 'E001', 'Supervisor', 'NV001'),
  ('U002', 'nv002', '00300', '00300', '1', 'A',  'Nguyen Thi Mai', 'mai.nguyen@bank.local','E002', 'Normal',     'NV002'),
  ('U003', 'nv003', '00400', '00400', '1', 'A',  'Le Van Hung',    'hung.le@bank.local',   'E003', 'Supervisor', 'NV003'),
  ('U004', 'nv004', '00700', '00700', '1', 'A',  'Pham Thu Ha',    'ha.pham@bank.local',   'E004', 'Normal',     'NV004'),
  ('U005', 'nv005', '00800', '00800', '1', 'A',  'Do Minh Tuan',   'tuan.do@bank.local',   'E005', 'Supervisor', 'NV005'),
  ('U006', 'nv006', '01100', '01100', '1', 'A',  'Vu Thi Lan',     'lan.vu@bank.local',    'E006', 'Normal',     'NV006'),
  ('U007', 'nv007', '00100', '00100', '1', 'A',  'Hoang Minh Duc', 'duc.hoang@bank.local', 'E007', 'IT',         'NV007'),
  ('U008', 'nv008', '00500', '00500', '1', 'IA', 'Bui Van Khoa',   NULL,                   'E008', 'Normal',     'NV008'),
  ('U009', 'nv009', '00200', '00200', '1', 'A',  'Dang Thi Yen',   'yen.dang@bank.local',  'E009', 'Normal',     'NV009'),
  ('U010', 'nv010', '00700', '00700', '1', 'IA', 'Ly Van Phong',   'phong.ly@bank.local',  'E010', 'Supervisor', 'NV010');
`;

export interface ColumnInfo {
  name: string;
  type: string;
  note?: string;
}

export interface TableInfo {
  name: string;
  description: string;
  columns: ColumnInfo[];
}

/** Mô tả lược đồ để hiển thị ở thanh tham chiếu bên cạnh trình soạn thảo. */
export const SCHEMA_TABLES: TableInfo[] = [
  {
    name: 'IST_BRANCH',
    description: 'Chi nhánh IST',
    columns: [
      { name: 'INSTITUTION_ID', type: 'VARCHAR2', note: 'mã tổ chức' },
      { name: 'BRANCH_ID', type: 'VARCHAR2', note: 'khóa chi nhánh' },
      { name: 'BRANCH_NAME', type: 'VARCHAR2' },
    ],
  },
  {
    name: 'CMS_BRANCH_EXT',
    description: 'Chi nhánh CMS',
    columns: [
      { name: 'BRANCH_ID', type: 'VARCHAR2', note: '→ IST_BRANCH' },
      { name: 'BRANCH_ADD', type: 'VARCHAR2' },
      { name: 'BRANCH_STATUS', type: 'VARCHAR2', note: 'A/IA' },
      { name: 'ADDRESS_ID', type: 'NUMBER', note: '→ MASTER_ADDRESS' },
    ],
  },
  {
    name: 'MASTER_ADDRESS',
    description: 'Địa chỉ',
    columns: [
      { name: 'ADDRESS_ID', type: 'NUMBER', note: 'khóa chính' },
      { name: 'ADDRESS1', type: 'VARCHAR2' },
      { name: 'CITY', type: 'VARCHAR2' },
      { name: 'PROVINCE_STATE', type: 'VARCHAR2' },
      { name: 'COUNTRY', type: 'VARCHAR2' },
    ],
  },
  {
    name: 'IST_CUSTOMER',
    description: 'Khách hàng IST',
    columns: [
      { name: 'ENTITY_ID', type: 'VARCHAR2', note: 'CIF' },
      { name: 'CUSTOMER_TYPE', type: 'CHAR', note: 'I cá nhân / C tổ chức' },
      { name: 'OPEN_DATE', type: 'DATE' },
      { name: 'ID_NUMBER', type: 'VARCHAR2', note: 'giấy tờ giả lập' },
      { name: 'ID_TYPE', type: 'VARCHAR2' },
    ],
  },
  {
    name: 'IST_CUSTOMER_EXT',
    description: 'Khách hàng mở rộng',
    columns: [
      { name: 'ENTITY_ID', type: 'VARCHAR2', note: 'CIF' },
      { name: 'DOB', type: 'DATE' },
      { name: 'GENDER', type: 'CHAR', note: 'M/F' },
      { name: 'NATIONALITY', type: 'VARCHAR2' },
    ],
  },
  {
    name: 'CMS_CUSTOMER_EXT',
    description: 'Khách hàng CMS',
    columns: [
      { name: 'ENTITY_ID', type: 'VARCHAR2', note: 'CIF' },
      { name: 'CUSTOMER_NAME', type: 'VARCHAR2' },
      { name: 'CUSTOMER_GROUP_CODE', type: 'VARCHAR2', note: 'PRI/STU/BUS' },
      { name: 'CUSTOMER_STATUS', type: 'VARCHAR2', note: 'A/IA' },
      { name: 'WORK_EMAIL_1', type: 'VARCHAR2', note: 'có thể NULL' },
      { name: 'ADDRESS_ID', type: 'NUMBER', note: '→ MASTER_ADDRESS' },
    ],
  },
  {
    name: 'IST_ACCOUNT',
    description: 'Tài khoản',
    columns: [
      { name: 'ENTITY_ID', type: 'VARCHAR2', note: 'số tài khoản' },
      { name: 'LEDGER_BALANCE', type: 'NUMBER', note: 'số dư sổ sách' },
      { name: 'AVAILABLE_BALANCE', type: 'NUMBER' },
      { name: 'CURRENCY_CODE', type: 'NUMBER', note: '704 VND / 840 USD' },
      { name: 'LAST_ACTIVITY_DATE', type: 'DATE' },
      { name: 'LAST_UPDATE_DATE', type: 'DATE' },
    ],
  },
  {
    name: 'IST_CARD',
    description: 'Thẻ IST',
    columns: [
      { name: 'ENTITY_ID', type: 'VARCHAR2', note: 'token thẻ' },
      { name: 'EXPIRYDATE', type: 'DATE' },
      { name: 'SEQ_NO', type: 'NUMBER' },
      { name: 'LAST_ACTIVITY_DATE', type: 'DATE' },
    ],
  },
  {
    name: 'IST_CMS_CARD',
    description: 'Thẻ CMS IST',
    columns: [
      { name: 'ENTITY_ID', type: 'VARCHAR2', note: 'token thẻ' },
      { name: 'EMBOSSNAME', type: 'VARCHAR2' },
      { name: 'CARDINDICATOR', type: 'CHAR', note: '0 chính / 1 phụ' },
      { name: 'ISSUEDATE', type: 'DATE' },
      { name: 'EXPIRYDATE', type: 'DATE' },
      { name: 'BLOCK_CODE', type: 'CHAR' },
    ],
  },
  {
    name: 'IST_CARD_EXT',
    description: 'Thẻ mở rộng',
    columns: [
      { name: 'ENTITY_ID', type: 'VARCHAR2', note: 'token thẻ' },
      { name: 'PRODUCT_ID', type: 'VARCHAR2', note: '→ CMS_PRODUCT.PRODUCT_CODE' },
      { name: 'PRODUCT_CAT', type: 'VARCHAR2', note: 'PRI/STU/BUS' },
      { name: 'CARD_BIN', type: 'VARCHAR2' },
      { name: 'ISSUE_DATE', type: 'DATE' },
      { name: 'ISSUING_BRANCH', type: 'VARCHAR2', note: '→ IST_BRANCH' },
    ],
  },
  {
    name: 'CMS_CARD_EXT',
    description: 'Thẻ CMS',
    columns: [
      { name: 'ENTITY_ID', type: 'VARCHAR2', note: 'token thẻ' },
      { name: 'MASKING_PAN', type: 'VARCHAR2' },
      { name: 'CHANNEL', type: 'VARCHAR2', note: 'CMS/TAB/DGBZ/DGBA' },
      { name: 'IS_PHYSICAL', type: 'VARCHAR2', note: 'P vật lý / V phi vật lý' },
      { name: 'SMS_STATUS', type: 'VARCHAR2', note: 'A/IA' },
      { name: 'CARD_PRIMARY', type: 'VARCHAR2', note: 'token thẻ chính' },
    ],
  },
  {
    name: 'IST_ISS_ENTITY',
    description: 'Trạng thái đối tượng',
    columns: [
      { name: 'ENTITY_TYPE', type: 'VARCHAR2', note: 'CUST/ACCT/CARD' },
      { name: 'ENTITY_ID', type: 'VARCHAR2' },
      { name: 'STATUS', type: 'VARCHAR2', note: '00/50/41/54/70/71/79/82/99' },
      { name: 'BRANCH_ID', type: 'VARCHAR2', note: '→ IST_BRANCH' },
      { name: 'DESCRIPTION', type: 'VARCHAR2' },
    ],
  },
  {
    name: 'IST_ENTITY_REL',
    description: 'Quan hệ đối tượng',
    columns: [
      { name: 'ENTITY_TYPE', type: 'VARCHAR2', note: 'ACCT/CARD' },
      { name: 'ENTITY_ID', type: 'VARCHAR2' },
      { name: 'REL_TYPE', type: 'VARCHAR2', note: 'CUST/ACCT' },
      { name: 'REL_ID', type: 'VARCHAR2' },
      { name: 'REL_INDICATOR', type: 'CHAR', note: 'P chính / S phụ' },
      { name: 'REL_SUBTYPE', type: 'VARCHAR2', note: '00 / PRIMARY / SECONDARY' },
    ],
  },
  {
    name: 'IST_STATUS',
    description: 'Danh mục trạng thái',
    columns: [
      { name: 'ENTITY_TYPE', type: 'VARCHAR2' },
      { name: 'STATUS', type: 'VARCHAR2' },
      { name: 'NAME', type: 'VARCHAR2' },
      { name: 'DESCRIPTION', type: 'VARCHAR2' },
    ],
  },
  {
    name: 'CMS_BIN',
    description: 'Đầu BIN',
    columns: [
      { name: 'BIN', type: 'VARCHAR2' },
      { name: 'BIN_TYPE', type: 'VARCHAR2', note: 'D nội địa / I quốc tế' },
      { name: 'BIN_DESCRIPTION', type: 'VARCHAR2' },
      { name: 'STATUS', type: 'VARCHAR2', note: 'A/IA' },
      { name: 'CARD_SCHEME', type: 'VARCHAR2' },
    ],
  },
  {
    name: 'CMS_PRODUCT',
    description: 'Sản phẩm thẻ',
    columns: [
      { name: 'PRODUCT_CODE', type: 'VARCHAR2' },
      { name: 'BIN', type: 'VARCHAR2' },
      { name: 'PRODUCT_DESCRIPTION', type: 'VARCHAR2' },
      { name: 'PRODUCT_CATEGORY', type: 'VARCHAR2', note: 'PRI/STU/BUS' },
      { name: 'PRODUCT_TYPE', type: 'VARCHAR2', note: 'DEB' },
      { name: 'PRODUCT_STATUS', type: 'VARCHAR2', note: 'A/IA' },
      { name: 'CARD_PERIOD', type: 'NUMBER', note: 'tháng' },
    ],
  },
  {
    name: 'CMS_FEE_TRANSACTION',
    description: 'Giao dịch phí',
    columns: [
      { name: 'TRANS_ID', type: 'VARCHAR2', note: 'khóa chính' },
      { name: 'TOKEN_PAN', type: 'VARCHAR2', note: 'token thẻ' },
      { name: 'AMOUNT', type: 'NUMBER' },
      { name: 'TRANS_DATE', type: 'DATE' },
      { name: 'STATUS', type: 'VARCHAR2', note: 'S thành công / F thất bại' },
      { name: 'DESCRIPTION', type: 'VARCHAR2' },
      { name: 'BRANCH', type: 'VARCHAR2' },
      { name: 'ACCOUNT_NUMBER', type: 'VARCHAR2' },
      { name: 'VAT', type: 'NUMBER' },
    ],
  },
  {
    name: 'IST_CMS_ACT',
    description: 'Lịch sử trạng thái thẻ',
    columns: [
      { name: 'PAN', type: 'VARCHAR2', note: 'token thẻ' },
      { name: 'BRANCH', type: 'VARCHAR2' },
      { name: 'CMS_FUNC', type: 'VARCHAR2' },
      { name: 'STATUS', type: 'VARCHAR2' },
      { name: 'OLD_STATUS', type: 'VARCHAR2' },
      { name: 'TX_DATE', type: 'DATE' },
      { name: 'CHANNEL', type: 'VARCHAR2' },
      { name: 'USER_ID', type: 'VARCHAR2' },
    ],
  },
  {
    name: 'CMS_USER_',
    description: 'Người dùng CMS',
    columns: [
      { name: 'ID', type: 'VARCHAR2', note: 'khóa chính' },
      { name: 'USERNAME', type: 'VARCHAR2' },
      { name: 'FULL_NAME', type: 'VARCHAR2' },
      { name: 'BRANCH_ID', type: 'VARCHAR2', note: '→ IST_BRANCH' },
      { name: 'COST_CENTER', type: 'VARCHAR2', note: '→ IST_BRANCH.BRANCH_ID' },
      { name: 'ACTIVE', type: 'VARCHAR2', note: 'A/IA' },
      { name: 'USER_GROUP', type: 'VARCHAR2', note: 'Normal/Supervisor/IT' },
      { name: 'EMAIL', type: 'VARCHAR2', note: 'có thể NULL' },
      { name: 'IAM_TELLER_ID', type: 'VARCHAR2' },
    ],
  },
  {
    name: 'dual',
    description: 'Bảng giả một dòng',
    columns: [{ name: 'dummy', type: 'VARCHAR2', note: 'luôn là X' }],
  },
];

export interface SampleQuery {
  label: string;
  sql: string;
}

/** Vài truy vấn mẫu để bấm nhanh trong trang Luyện tập. */
export const SAMPLE_QUERIES: SampleQuery[] = [
  {
    label: 'Tất cả tài khoản',
    sql: 'SELECT * FROM IST_ACCOUNT;',
  },
  {
    label: 'Số dư theo chi nhánh',
    sql: `SELECT b.BRANCH_NAME,
       SUM(a.LEDGER_BALANCE) AS tong_so_du
FROM IST_ACCOUNT a
JOIN IST_ISS_ENTITY e
  ON e.ENTITY_TYPE = 'ACCT' AND e.ENTITY_ID = a.ENTITY_ID
JOIN IST_BRANCH b
  ON b.BRANCH_ID = e.BRANCH_ID
GROUP BY b.BRANCH_NAME
ORDER BY tong_so_du DESC;`,
  },
  {
    label: 'Top khách theo số dư',
    sql: `SELECT c.CUSTOMER_NAME,
       SUM(a.LEDGER_BALANCE) AS tong_so_du
FROM CMS_CUSTOMER_EXT c
JOIN IST_ENTITY_REL r
  ON r.ENTITY_TYPE = 'ACCT' AND r.REL_TYPE = 'CUST' AND r.REL_ID = c.ENTITY_ID
JOIN IST_ACCOUNT a
  ON a.ENTITY_ID = r.ENTITY_ID
GROUP BY c.CUSTOMER_NAME
ORDER BY tong_so_du DESC
FETCH FIRST 5 ROWS ONLY;`,
  },
  {
    label: 'Tài khoản đang hoạt động',
    sql: `SELECT a.ENTITY_ID, a.LEDGER_BALANCE, e.STATUS
FROM IST_ACCOUNT a
JOIN IST_ISS_ENTITY e
  ON e.ENTITY_TYPE = 'ACCT' AND e.ENTITY_ID = a.ENTITY_ID
WHERE e.STATUS = '00'
ORDER BY a.LEDGER_BALANCE DESC;`,
  },
];

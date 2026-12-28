export type TestLevel = 'Cơ bản' | 'Trung cấp' | 'Nâng cao' | 'Tổng hợp';
export type TestDifficulty = 'Dễ' | 'Trung bình' | 'Khó';
export type TestQuestionKind = 'sql' | 'choice';

export interface TestChoice {
  id: string;
  text: string;
}

interface TestQuestionBase {
  id: string;
  title: string;
  topic: string;
  difficulty: TestDifficulty;
  prompt: string;
}

export interface SqlTestQuestion extends TestQuestionBase {
  kind: 'sql';
  solutionSql: string;
  orderMatters: boolean;
}

export interface ChoiceTestQuestion extends TestQuestionBase {
  kind: 'choice';
  options: TestChoice[];
  correctOptionId: string;
  explanation: string;
}

export type TestQuestion = SqlTestQuestion | ChoiceTestQuestion;

export interface CourseTest {
  id: string;
  slug: string;
  title: string;
  level: TestLevel;
  summary: string;
  minutes: number;
  questions: TestQuestion[];
}

export const TESTS: CourseTest[] = [
  {
    id: 'kt-tong-hop',
    slug: 'tong-hop',
    title: 'Kiểm tra tổng hợp',
    level: 'Tổng hợp',
    summary:
      'Đề cuối khóa gồm 10 câu trắc nghiệm lý thuyết và 30 câu viết SQL: 15 câu dễ, 10 câu trung bình và 5 câu khó, bám inquiry, phát hành, dập thẻ, PIN và báo cáo phí CMS/IST.',
    minutes: 75,
    questions: [
      {
        kind: 'choice',
        id: 'kth-t01',
        title: 'SELECT chỉ đọc dữ liệu',
        topic: 'SELECT',
        difficulty: 'Dễ',
        prompt: 'Lệnh SELECT trong khóa này dùng để làm gì?',
        options: [
          { id: 'a', text: 'Sửa số dư của các tài khoản trong bảng' },
          { id: 'b', text: 'Đọc dữ liệu và trả về một bảng kết quả, không sửa bảng gốc' },
          { id: 'c', text: 'Xóa các dòng không thỏa điều kiện' },
          { id: 'd', text: 'Tạo một bảng mới trên đĩa' },
        ],
        correctOptionId: 'b',
        explanation: 'SELECT không sửa dữ liệu. Nó chỉ trả về một bảng kết quả từ những gì bạn hỏi.',
      },
      {
        kind: 'choice',
        id: 'kth-t02',
        title: 'Quan hệ thẻ với khách',
        topic: 'IST_ENTITY_REL',
        difficulty: 'Dễ',
        prompt: "Muốn lấy CIF của một thẻ, điều kiện nào đúng trên IST_ENTITY_REL?",
        options: [
          { id: 'a', text: "ENTITY_TYPE = 'ACCT' AND REL_TYPE = 'CARD'" },
          { id: 'b', text: "ENTITY_TYPE = 'CARD' AND REL_TYPE = 'CUST' AND REL_SUBTYPE = '00'" },
          { id: 'c', text: "ENTITY_TYPE = 'CUST' AND REL_TYPE = 'CARD'" },
          { id: 'd', text: 'Chỉ cần JOIN IST_CARD với CMS_CUSTOMER_EXT theo ENTITY_ID' },
        ],
        correctOptionId: 'b',
        explanation:
          "Thẻ không lưu CIF trên IST_CARD. Quan hệ hiệu lực là ENTITY_TYPE = 'CARD', REL_TYPE = 'CUST', REL_SUBTYPE = '00', REL_ID là CIF.",
      },
      {
        kind: 'choice',
        id: 'kth-t03',
        title: 'Tài khoản chính của thẻ',
        topic: 'REL_SUBTYPE',
        difficulty: 'Dễ',
        prompt: "Phát hành thẻ phụ tìm tài khoản chính bằng REL_SUBTYPE nào?",
        options: [
          { id: 'a', text: "'00'" },
          { id: 'b', text: "'PRIMARY'" },
          { id: 'c', text: "'P'" },
          { id: 'd', text: "'MAIN'" },
        ],
        correctOptionId: 'b',
        explanation: "Quan hệ thẻ–tài khoản chính dùng REL_TYPE = 'ACCT' và REL_SUBTYPE = 'PRIMARY'.",
      },
      {
        kind: 'choice',
        id: 'kth-t04',
        title: 'Trạng thái thẻ',
        topic: 'IST_ISS_ENTITY',
        difficulty: 'Dễ',
        prompt: 'Trạng thái vòng đời thẻ (50, 71, 79, 82) nằm ở bảng nào?',
        options: [
          { id: 'a', text: 'IST_CARD' },
          { id: 'b', text: 'CMS_CARD_EXT' },
          { id: 'c', text: 'IST_ISS_ENTITY' },
          { id: 'd', text: 'IST_ACCOUNT' },
        ],
        correctOptionId: 'c',
        explanation: "IST_ISS_ENTITY giữ STATUS theo ENTITY_TYPE. Với thẻ thì ENTITY_TYPE = 'CARD'.",
      },
      {
        kind: 'choice',
        id: 'kth-t05',
        title: 'Hàng chờ dập thẻ',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "EmbossingService lấy thẻ chờ dập với STATUS nào?",
        options: [
          { id: 'a', text: "'50'" },
          { id: 'b', text: "'71'" },
          { id: 'c', text: "'82'" },
          { id: 'd', text: "'41'" },
        ],
        correctOptionId: 'b',
        explanation: "STATUS = '71' là đã duyệt, chờ dập thẻ.",
      },
      {
        kind: 'choice',
        id: 'kth-t06',
        title: 'FETCH FIRST',
        topic: 'ORDER BY',
        difficulty: 'Trung bình',
        prompt: 'Muốn lấy 5 thẻ phát hành gần nhất, viết thế nào cho đúng Oracle?',
        options: [
          { id: 'a', text: 'LIMIT 5 rồi ORDER BY ISSUE_DATE DESC' },
          { id: 'b', text: 'ORDER BY ISSUE_DATE DESC FETCH FIRST 5 ROWS ONLY' },
          { id: 'c', text: 'GROUP BY ISSUE_DATE FETCH FIRST 5 ROWS ONLY' },
          { id: 'd', text: 'FETCH FIRST 5 ROWS ONLY rồi mới ORDER BY' },
        ],
        correctOptionId: 'b',
        explanation: 'ORDER BY viết trước FETCH FIRST. DESC sắp giảm dần rồi mới cắt 5 dòng.',
      },
      {
        kind: 'choice',
        id: 'kth-t07',
        title: 'CARDINDICATOR',
        topic: 'CASE',
        difficulty: 'Trung bình',
        prompt: "IST_CMS_CARD.CARDINDICATOR = '0' nghĩa là gì?",
        options: [
          { id: 'a', text: 'Thẻ phụ' },
          { id: 'b', text: 'Thẻ chính' },
          { id: 'c', text: 'Thẻ ảo' },
          { id: 'd', text: 'Thẻ đã khóa' },
        ],
        correctOptionId: 'b',
        explanation: "CARDINDICATOR '0' là thẻ chính, '1' là thẻ phụ.",
      },
      {
        kind: 'choice',
        id: 'kth-t08',
        title: 'Phí thành công',
        topic: 'WHERE',
        difficulty: 'Trung bình',
        prompt: "Báo cáo phí phát hành chỉ cộng giao dịch STATUS nào?",
        options: [
          { id: 'a', text: "'A'" },
          { id: 'b', text: "'00'" },
          { id: 'c', text: "'S'" },
          { id: 'd', text: "'50'" },
        ],
        correctOptionId: 'c',
        explanation: "CMS_FEE_TRANSACTION.STATUS = 'S' là thành công, 'F' là thất bại.",
      },
      {
        kind: 'choice',
        id: 'kth-t09',
        title: 'Thẻ thuộc cả CIF và tài khoản',
        topic: 'HAVING',
        difficulty: 'Khó',
        prompt:
          "Inquiry tìm thẻ thuộc đồng thời một CIF và một số tài khoản. Sau GROUP BY ENTITY_ID, HAVING nào đúng?",
        options: [
          { id: 'a', text: 'HAVING COUNT(*) = 1' },
          { id: 'b', text: 'HAVING COUNT(*) = 2' },
          { id: 'c', text: 'HAVING SUM(REL_ID) = 2' },
          { id: 'd', text: 'HAVING MAX(REL_TYPE) = 2' },
        ],
        correctOptionId: 'b',
        explanation:
          'Mỗi quan hệ CUST hoặc ACCT là một dòng. Thẻ khớp cả hai mã thì COUNT(*) = 2.',
      },
      {
        kind: 'choice',
        id: 'kth-t10',
        title: 'Cost center của user',
        topic: 'JOIN',
        difficulty: 'Khó',
        prompt: 'Báo cáo lấy tên chi nhánh của user đang đăng nhập bằng cột nào trên CMS_USER_?',
        options: [
          { id: 'a', text: 'IAM_TELLER_ID nối IST_CARD_EXT.SELLER_ID' },
          { id: 'b', text: 'COST_CENTER nối IST_BRANCH.BRANCH_ID' },
          { id: 'c', text: 'USERNAME nối IST_BRANCH.BRANCH_NAME' },
          { id: 'd', text: 'EMAIL nối MASTER_ADDRESS.CITY' },
        ],
        correctOptionId: 'b',
        explanation: 'BranchReportService nối CMS_USER_.COST_CENTER với IST_BRANCH.BRANCH_ID.',
      },
      {
        kind: 'sql',
        id: 'kth-q01',
        title: 'PAN che',
        topic: 'SELECT',
        difficulty: 'Dễ',
        prompt: 'Lấy ENTITY_ID và MASKING_PAN của tất cả thẻ.',
        solutionSql: 'SELECT ENTITY_ID, MASKING_PAN FROM CMS_CARD_EXT',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q02',
        title: 'Thẻ vật lý',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy ENTITY_ID khi IS_PHYSICAL = 'P'.",
        solutionSql: "SELECT ENTITY_ID FROM CMS_CARD_EXT WHERE IS_PHYSICAL = 'P'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q03',
        title: 'Thẻ hoạt động',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy ENTITY_ID của thẻ STATUS = '50'.",
        solutionSql: "SELECT ENTITY_ID FROM IST_ISS_ENTITY WHERE ENTITY_TYPE = 'CARD' AND STATUS = '50'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q04',
        title: 'Hàng chờ dập',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy ENTITY_ID và BRANCH_ID của thẻ STATUS = '71'.",
        solutionSql: "SELECT ENTITY_ID, BRANCH_ID FROM IST_ISS_ENTITY WHERE ENTITY_TYPE = 'CARD' AND STATUS = '71'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q05',
        title: 'Phí thành công',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy TRANS_ID và AMOUNT khi STATUS = 'S'.",
        solutionSql: "SELECT TRANS_ID, AMOUNT FROM CMS_FEE_TRANSACTION WHERE STATUS = 'S'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q06',
        title: 'Thẻ chính',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy ENTITY_ID khi CARDINDICATOR = '0'.",
        solutionSql: "SELECT ENTITY_ID FROM IST_CMS_CARD WHERE CARDINDICATOR = '0'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q07',
        title: 'Khách cá nhân',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy ENTITY_ID khi CUSTOMER_TYPE = 'I'.",
        solutionSql: "SELECT ENTITY_ID FROM IST_CUSTOMER WHERE CUSTOMER_TYPE = 'I'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q08',
        title: 'BIN nội địa',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy BIN khi BIN_TYPE = 'D' và STATUS = 'A'.",
        solutionSql: "SELECT BIN FROM CMS_BIN WHERE BIN_TYPE = 'D' AND STATUS = 'A'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q09',
        title: 'Kênh Tablet',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy ENTITY_ID khi CHANNEL = 'TAB'.",
        solutionSql: "SELECT ENTITY_ID FROM CMS_CARD_EXT WHERE CHANNEL = 'TAB'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q10',
        title: 'User theo username',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy FULL_NAME và COST_CENTER khi USERNAME = 'nv004'.",
        solutionSql: "SELECT FULL_NAME, COST_CENTER FROM CMS_USER_ WHERE USERNAME = 'nv004'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q11',
        title: 'Nhật ký phát hành',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy PAN và TX_DATE khi CMS_FUNC = '13'.",
        solutionSql: "SELECT PAN, TX_DATE FROM IST_CMS_ACT WHERE CMS_FUNC = '13'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q12',
        title: 'Quan hệ thẻ khách',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy ENTITY_ID và REL_ID khi ENTITY_TYPE = 'CARD' AND REL_TYPE = 'CUST' AND REL_SUBTYPE = '00'.",
        solutionSql:
          "SELECT ENTITY_ID, REL_ID FROM IST_ENTITY_REL WHERE ENTITY_TYPE = 'CARD' AND REL_TYPE = 'CUST' AND REL_SUBTYPE = '00'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q13',
        title: 'Thẻ chờ PIN',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy ENTITY_ID khi ENTITY_TYPE = 'CARD' AND STATUS = '79'.",
        solutionSql: "SELECT ENTITY_ID FROM IST_ISS_ENTITY WHERE ENTITY_TYPE = 'CARD' AND STATUS = '79'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q14',
        title: 'Sản phẩm đang mở',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy PRODUCT_CODE và PRODUCT_DESCRIPTION khi PRODUCT_STATUS = 'A'.",
        solutionSql: "SELECT PRODUCT_CODE, PRODUCT_DESCRIPTION FROM CMS_PRODUCT WHERE PRODUCT_STATUS = 'A'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q15',
        title: 'Năm phí lớn nhất',
        topic: 'FETCH FIRST',
        difficulty: 'Dễ',
        prompt: "Lấy TRANS_ID và AMOUNT của phí STATUS = 'S', AMOUNT giảm dần, 5 dòng. Thứ tự dòng được chấm.",
        solutionSql:
          "SELECT TRANS_ID, AMOUNT FROM CMS_FEE_TRANSACTION WHERE STATUS = 'S' ORDER BY AMOUNT DESC FETCH FIRST 5 ROWS ONLY",
        orderMatters: true,
      },
      {
        kind: 'sql',
        id: 'kth-q16',
        title: 'Inquiry thẻ',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt: 'Lấy c.ENTITY_ID, c.MASKING_PAN, i.EMBOSSNAME, e.STATUS. Nối CMS_CARD_EXT, IST_CMS_CARD, IST_ISS_ENTITY.',
        solutionSql:
          "SELECT c.ENTITY_ID, c.MASKING_PAN, i.EMBOSSNAME, e.STATUS FROM CMS_CARD_EXT c JOIN IST_CMS_CARD i ON i.ENTITY_ID = c.ENTITY_ID JOIN IST_ISS_ENTITY e ON e.ENTITY_ID = c.ENTITY_ID AND e.ENTITY_TYPE = 'CARD'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q17',
        title: 'Thẻ kèm CIF',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt: "Lấy r.ENTITY_ID, r.REL_ID, c.CUSTOMER_NAME. Quan hệ CARD/CUST/00.",
        solutionSql:
          "SELECT r.ENTITY_ID, r.REL_ID, c.CUSTOMER_NAME FROM IST_ENTITY_REL r JOIN CMS_CUSTOMER_EXT c ON c.ENTITY_ID = r.REL_ID WHERE r.ENTITY_TYPE = 'CARD' AND r.REL_TYPE = 'CUST' AND r.REL_SUBTYPE = '00'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q18',
        title: 'Giải mã kênh',
        topic: 'CASE',
        difficulty: 'Trung bình',
        prompt:
          "Lấy ENTITY_ID và CASE CHANNEL WHEN 'CMS' THEN 'OMI CMS' WHEN 'TAB' THEN 'Tablet' WHEN 'DGBZ' THEN 'Digibiz' WHEN 'DGBA' THEN 'Digibank' ELSE CHANNEL END AS kenh.",
        solutionSql:
          "SELECT ENTITY_ID, CASE CHANNEL WHEN 'CMS' THEN 'OMI CMS' WHEN 'TAB' THEN 'Tablet' WHEN 'DGBZ' THEN 'Digibiz' WHEN 'DGBA' THEN 'Digibank' ELSE CHANNEL END AS kenh FROM CMS_CARD_EXT",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q19',
        title: 'Tổng phí theo chi nhánh',
        topic: 'GROUP BY',
        difficulty: 'Trung bình',
        prompt: "Lấy BRANCH_NAME và SUM(AMOUNT) AS tong_phi với STATUS = 'S'.",
        solutionSql:
          "SELECT b.BRANCH_NAME, SUM(t.AMOUNT) AS tong_phi FROM CMS_FEE_TRANSACTION t JOIN IST_BRANCH b ON b.BRANCH_ID = t.BRANCH WHERE t.STATUS = 'S' GROUP BY b.BRANCH_NAME",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q20',
        title: 'Nhãn chi nhánh user',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt:
          "Lấy COST_CENTER || ' - ' || BRANCH_NAME AS branch_code_name của USERNAME = 'nv001'. FETCH FIRST 1 ROWS ONLY.",
        solutionSql:
          "SELECT u.COST_CENTER || ' - ' || b.BRANCH_NAME AS branch_code_name FROM CMS_USER_ u JOIN IST_BRANCH b ON b.BRANCH_ID = u.COST_CENTER WHERE u.USERNAME = 'nv001' FETCH FIRST 1 ROWS ONLY",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q21',
        title: 'Thẻ hết hạn chưa đóng',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt:
          "Lấy e.ENTITY_ID, c.EXPIRYDATE, e.STATUS khi EXPIRYDATE < DATE '2026-12-28' và STATUS NOT IN ('54','60','41','42','43').",
        solutionSql:
          "SELECT e.ENTITY_ID, c.EXPIRYDATE, e.STATUS FROM IST_ISS_ENTITY e JOIN IST_CMS_CARD c ON c.ENTITY_ID = e.ENTITY_ID WHERE e.ENTITY_TYPE = 'CARD' AND c.EXPIRYDATE < DATE '2026-12-28' AND e.STATUS NOT IN ('54','60','41','42','43')",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q22',
        title: 'Thẻ của CIF',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt: "Lấy MASKING_PAN và STATUS của thẻ thuộc CIF 1000000002.",
        solutionSql:
          "SELECT c.MASKING_PAN, e.STATUS FROM IST_ENTITY_REL r JOIN CMS_CARD_EXT c ON c.ENTITY_ID = r.ENTITY_ID JOIN IST_ISS_ENTITY e ON e.ENTITY_ID = r.ENTITY_ID AND e.ENTITY_TYPE = 'CARD' WHERE r.ENTITY_TYPE = 'CARD' AND r.REL_TYPE = 'CUST' AND r.REL_ID = '1000000002'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q23',
        title: 'Đếm thẻ theo trạng thái',
        topic: 'GROUP BY',
        difficulty: 'Trung bình',
        prompt: "Đếm thẻ theo STATUS. Hiển thị STATUS và so_the.",
        solutionSql:
          "SELECT STATUS, COUNT(*) AS so_the FROM IST_ISS_ENTITY WHERE ENTITY_TYPE = 'CARD' GROUP BY STATUS",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q24',
        title: 'Thẻ kèm sản phẩm',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt: 'Lấy x.ENTITY_ID, p.PRODUCT_DESCRIPTION. Nối IST_CARD_EXT với CMS_PRODUCT theo BIN và PRODUCT_CODE.',
        solutionSql:
          'SELECT x.ENTITY_ID, p.PRODUCT_DESCRIPTION FROM IST_CARD_EXT x JOIN CMS_PRODUCT p ON p.BIN = x.CARD_BIN AND p.PRODUCT_CODE = x.PRODUCT_ID',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q25',
        title: 'NVL email',
        topic: 'NVL',
        difficulty: 'Trung bình',
        prompt: "Lấy CUSTOMER_NAME, NVL(WORK_EMAIL_1, 'CHUA CO EMAIL') AS email.",
        solutionSql: "SELECT CUSTOMER_NAME, NVL(WORK_EMAIL_1, 'CHUA CO EMAIL') AS email FROM CMS_CUSTOMER_EXT",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q26',
        title: 'Thẻ thuộc CIF và tài khoản',
        topic: 'HAVING',
        difficulty: 'Khó',
        prompt:
          "Lấy ENTITY_ID của thẻ thuộc cả CIF 1000000001 và tài khoản ACC0000000002. GROUP BY ENTITY_ID HAVING COUNT(*) = 2.",
        solutionSql:
          "SELECT ENTITY_ID FROM IST_ENTITY_REL WHERE ENTITY_TYPE = 'CARD' AND REL_TYPE IN ('CUST','ACCT') AND REL_ID IN ('1000000001','ACC0000000002') GROUP BY ENTITY_ID HAVING COUNT(*) = 2",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q27',
        title: 'Khách chưa có thẻ',
        topic: 'NOT EXISTS',
        difficulty: 'Khó',
        prompt: 'Lấy CUSTOMER_NAME của khách chưa có thẻ.',
        solutionSql:
          "SELECT c.CUSTOMER_NAME FROM CMS_CUSTOMER_EXT c WHERE NOT EXISTS (SELECT 1 FROM IST_ENTITY_REL r WHERE r.ENTITY_TYPE = 'CARD' AND r.REL_TYPE = 'CUST' AND r.REL_ID = c.ENTITY_ID)",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q28',
        title: 'Tài khoản chưa có thẻ chính',
        topic: 'NOT EXISTS',
        difficulty: 'Khó',
        prompt: "Lấy ENTITY_ID của tài khoản chưa gắn thẻ REL_SUBTYPE = 'PRIMARY'.",
        solutionSql:
          "SELECT a.ENTITY_ID FROM IST_ACCOUNT a WHERE NOT EXISTS (SELECT 1 FROM IST_ENTITY_REL r WHERE r.ENTITY_TYPE = 'CARD' AND r.REL_TYPE = 'ACCT' AND r.REL_SUBTYPE = 'PRIMARY' AND r.REL_ID = a.ENTITY_ID)",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q29',
        title: 'Phí trên trung bình',
        topic: 'CTE',
        difficulty: 'Khó',
        prompt:
          "Dùng CTE tính tổng AMOUNT từng TOKEN_PAN với STATUS = 'S'. Giữ thẻ có tổng cao hơn trung bình các tổng đó. Hiển thị TOKEN_PAN và tong_phi.",
        solutionSql:
          "WITH phi AS (SELECT TOKEN_PAN, SUM(AMOUNT) AS tong_phi FROM CMS_FEE_TRANSACTION WHERE STATUS = 'S' GROUP BY TOKEN_PAN) SELECT TOKEN_PAN, tong_phi FROM phi WHERE tong_phi > (SELECT AVG(tong_phi) FROM phi)",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q30',
        title: 'Khách có hơn một thẻ',
        topic: 'HAVING',
        difficulty: 'Khó',
        prompt: 'Lấy CUSTOMER_NAME và so_the của khách có COUNT thẻ > 1.',
        solutionSql:
          "SELECT c.CUSTOMER_NAME, COUNT(*) AS so_the FROM CMS_CUSTOMER_EXT c JOIN IST_ENTITY_REL r ON r.REL_ID = c.ENTITY_ID AND r.ENTITY_TYPE = 'CARD' AND r.REL_TYPE = 'CUST' GROUP BY c.CUSTOMER_NAME HAVING COUNT(*) > 1",
        orderMatters: false,
      },
    ],
  },
  {
    id: 'kt-co-ban',
    slug: 'co-ban',
    title: 'Kiểm tra cơ bản',
    level: 'Cơ bản',
    summary:
      'Trắc nghiệm SELECT, WHERE, trạng thái thẻ và quan hệ IST_ENTITY_REL, rồi 5 câu viết SQL inquiry CMS.',
    minutes: 20,
    questions: [
      {
        kind: 'choice',
        id: 'kt1-t1',
        title: 'MASKING_PAN',
        topic: 'SELECT',
        difficulty: 'Dễ',
        prompt: 'Màn Card Inquiry hiển thị số thẻ đã che. Cột nào đúng?',
        options: [
          { id: 'a', text: 'IST_CARD.ENTITY_ID' },
          { id: 'b', text: 'CMS_CARD_EXT.MASKING_PAN' },
          { id: 'c', text: 'IST_ACCOUNT.ENTITY_ID' },
          { id: 'd', text: 'CMS_USER_.USERNAME' },
        ],
        correctOptionId: 'b',
        explanation: 'MASKING_PAN nằm trên CMS_CARD_EXT. ENTITY_ID của thẻ là token, không phải PAN đầy đủ.',
      },
      {
        kind: 'choice',
        id: 'kt1-t2',
        title: 'IS_PHYSICAL',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "IS_PHYSICAL = 'V' nghĩa là gì?",
        options: [
          { id: 'a', text: 'Thẻ vật lý' },
          { id: 'b', text: 'Thẻ phi vật lý' },
          { id: 'c', text: 'Thẻ phụ' },
          { id: 'd', text: 'Thẻ hết hạn' },
        ],
        correctOptionId: 'b',
        explanation: "P là physical, V là virtual.",
      },
      {
        kind: 'choice',
        id: 'kt1-t3',
        title: 'STATUS 50',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "STATUS = '50' trên thẻ nghĩa là gì trong dữ liệu mẫu?",
        options: [
          { id: 'a', text: 'Chờ dập thẻ' },
          { id: 'b', text: 'Thẻ đang hoạt động bình thường' },
          { id: 'c', text: 'Thẻ đã in PIN' },
          { id: 'd', text: 'Tài khoản bị khóa' },
        ],
        correctOptionId: 'b',
        explanation: "STATUS '50' là Normal.",
      },
      {
        kind: 'choice',
        id: 'kt1-t4',
        title: 'Chuỗi trong WHERE',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Khi so sánh CHANNEL với 'TAB', giá trị chữ phải viết thế nào?",
        options: [
          { id: 'a', text: 'Để trần, không cần dấu gì' },
          { id: 'b', text: 'Đặt trong nháy kép' },
          { id: 'c', text: 'Đặt trong nháy đơn' },
          { id: 'd', text: 'Đặt trong dấu ngoặc vuông' },
        ],
        correctOptionId: 'c',
        explanation: 'Chuỗi SQL nằm trong nháy đơn.',
      },
      {
        kind: 'choice',
        id: 'kt1-t5',
        title: 'CIF trên quan hệ',
        topic: 'IST_ENTITY_REL',
        difficulty: 'Dễ',
        prompt: "REL_ID khi REL_TYPE = 'CUST' chứa gì?",
        options: [
          { id: 'a', text: 'Số tài khoản' },
          { id: 'b', text: 'CIF khách hàng' },
          { id: 'c', text: 'Mã BIN' },
          { id: 'd', text: 'Mã chi nhánh' },
        ],
        correctOptionId: 'b',
        explanation: "REL_TYPE = 'CUST' thì REL_ID là CIF.",
      },
      {
        kind: 'sql',
        id: 'kt1-q1',
        title: 'Danh sách chi nhánh',
        topic: 'SELECT',
        difficulty: 'Dễ',
        prompt: 'Lấy BRANCH_ID và BRANCH_NAME của tất cả chi nhánh.',
        solutionSql: 'SELECT BRANCH_ID, BRANCH_NAME FROM IST_BRANCH',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt1-q2',
        title: 'Thẻ phi vật lý',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy ENTITY_ID và CHANNEL khi IS_PHYSICAL = 'V'.",
        solutionSql: "SELECT ENTITY_ID, CHANNEL FROM CMS_CARD_EXT WHERE IS_PHYSICAL = 'V'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt1-q3',
        title: 'Thẻ khóa nóng',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy ENTITY_ID khi ENTITY_TYPE = 'CARD' AND STATUS = '41'.",
        solutionSql: "SELECT ENTITY_ID FROM IST_ISS_ENTITY WHERE ENTITY_TYPE = 'CARD' AND STATUS = '41'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt1-q4',
        title: 'Phí thất bại',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy TRANS_ID và DESCRIPTION khi STATUS = 'F'.",
        solutionSql: "SELECT TRANS_ID, DESCRIPTION FROM CMS_FEE_TRANSACTION WHERE STATUS = 'F'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt1-q5',
        title: 'Thẻ phụ',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Lấy ENTITY_ID khi CARDINDICATOR = '1'.",
        solutionSql: "SELECT ENTITY_ID FROM IST_CMS_CARD WHERE CARDINDICATOR = '1'",
        orderMatters: false,
      },
    ],
  },
  {
    id: 'kt-trung-cap',
    slug: 'trung-cap',
    title: 'Kiểm tra trung cấp',
    level: 'Trung cấp',
    summary:
      'Trắc nghiệm JOIN, CASE, GROUP BY trên thẻ và phí, rồi 5 câu viết SQL inquiry và báo cáo.',
    minutes: 25,
    questions: [
      {
        kind: 'choice',
        id: 'kt2-t1',
        title: 'JOIN thẻ với trạng thái',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt: 'Nối CMS_CARD_EXT với IST_ISS_ENTITY cần thêm điều kiện nào ngoài ENTITY_ID?',
        options: [
          { id: 'a', text: "ENTITY_TYPE = 'CARD'" },
          { id: 'b', text: "REL_TYPE = 'CUST'" },
          { id: 'c', text: "STATUS = 'S'" },
          { id: 'd', text: 'Không cần điều kiện nào khác' },
        ],
        correctOptionId: 'a',
        explanation: "IST_ISS_ENTITY chứa cả CUST, ACCT, CARD. Phải lọc ENTITY_TYPE = 'CARD'.",
      },
      {
        kind: 'choice',
        id: 'kt2-t2',
        title: 'COUNT sau LEFT JOIN',
        topic: 'LEFT JOIN',
        difficulty: 'Trung bình',
        prompt: 'Đếm số phí từng thẻ kể cả thẻ chưa có phí, dùng hàm nào?',
        options: [
          { id: 'a', text: 'COUNT(*)' },
          { id: 'b', text: 'COUNT(TRANS_ID)' },
          { id: 'c', text: 'SUM(*)' },
          { id: 'd', text: 'AVG(TRANS_ID)' },
        ],
        correctOptionId: 'b',
        explanation: 'COUNT(*) đếm cả dòng LEFT JOIN không khớp thành 1. COUNT(TRANS_ID) bỏ NULL nên ra 0.',
      },
      {
        kind: 'choice',
        id: 'kt2-t3',
        title: 'CASE kênh',
        topic: 'CASE',
        difficulty: 'Trung bình',
        prompt: 'CASE dùng để làm gì trong báo cáo thông tin khách?',
        options: [
          { id: 'a', text: 'Xóa dòng không khớp' },
          { id: 'b', text: 'Đổi mã CHANNEL, IS_PHYSICAL, DELIVERY_METHOD thành nhãn đọc được' },
          { id: 'c', text: 'Tạo chỉ mục mới' },
          { id: 'd', text: 'Sắp xếp kết quả' },
        ],
        correctOptionId: 'b',
        explanation: 'Báo cáo map mã nội bộ sang nhãn như Tablet, Physical, Deliver to Branch.',
      },
      {
        kind: 'choice',
        id: 'kt2-t4',
        title: 'HAVING',
        topic: 'HAVING',
        difficulty: 'Trung bình',
        prompt: 'WHERE và HAVING khác nhau thế nào?',
        options: [
          { id: 'a', text: 'Hai mệnh đề luôn thay thế được cho nhau' },
          { id: 'b', text: 'WHERE lọc từng dòng, HAVING lọc sau khi đã gom nhóm' },
          { id: 'c', text: 'HAVING chỉ dùng với SELECT *' },
          { id: 'd', text: 'WHERE chỉ dùng sau GROUP BY' },
        ],
        correctOptionId: 'b',
        explanation: 'Điều kiện trên COUNT hay SUM đặt ở HAVING.',
      },
      {
        kind: 'choice',
        id: 'kt2-t5',
        title: 'Sản phẩm của thẻ',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt: 'Nối IST_CARD_EXT với CMS_PRODUCT bằng cặp cột nào?',
        options: [
          { id: 'a', text: 'ENTITY_ID = PRODUCT_CODE' },
          { id: 'b', text: 'CARD_BIN = BIN và PRODUCT_ID = PRODUCT_CODE' },
          { id: 'c', text: 'ISSUING_BRANCH = INSTITUTION_ID' },
          { id: 'd', text: 'CURRENCY_CODE = CARD_PERIOD' },
        ],
        correctOptionId: 'b',
        explanation: 'Sản phẩm được xác định bởi BIN và PRODUCT_CODE.',
      },
      {
        kind: 'sql',
        id: 'kt2-q1',
        title: 'Thẻ kèm tên dập',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt: 'Lấy c.MASKING_PAN, i.EMBOSSNAME, e.STATUS.',
        solutionSql:
          "SELECT c.MASKING_PAN, i.EMBOSSNAME, e.STATUS FROM CMS_CARD_EXT c JOIN IST_CMS_CARD i ON i.ENTITY_ID = c.ENTITY_ID JOIN IST_ISS_ENTITY e ON e.ENTITY_ID = c.ENTITY_ID AND e.ENTITY_TYPE = 'CARD'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt2-q2',
        title: 'Phí theo chi nhánh',
        topic: 'GROUP BY',
        difficulty: 'Trung bình',
        prompt: "Lấy BRANCH_NAME, COUNT(*) AS so_gd với phí STATUS = 'S'.",
        solutionSql:
          "SELECT b.BRANCH_NAME, COUNT(*) AS so_gd FROM CMS_FEE_TRANSACTION t JOIN IST_BRANCH b ON b.BRANCH_ID = t.BRANCH WHERE t.STATUS = 'S' GROUP BY b.BRANCH_NAME",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt2-q3',
        title: 'Giải mã giao thẻ',
        topic: 'CASE',
        difficulty: 'Trung bình',
        prompt:
          "Lấy ENTITY_ID và CASE DELIVERY_METHOD WHEN 'DTC' THEN 'Deliver to Customer' WHEN 'DTB' THEN 'Deliver to Branch' END AS giao_the.",
        solutionSql:
          "SELECT ENTITY_ID, CASE DELIVERY_METHOD WHEN 'DTC' THEN 'Deliver to Customer' WHEN 'DTB' THEN 'Deliver to Branch' END AS giao_the FROM CMS_CARD_EXT",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt2-q4',
        title: 'User và chi nhánh',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt: 'Lấy FULL_NAME và BRANCH_NAME. Nối COST_CENTER với IST_BRANCH.',
        solutionSql:
          'SELECT u.FULL_NAME, b.BRANCH_NAME FROM CMS_USER_ u JOIN IST_BRANCH b ON b.BRANCH_ID = u.COST_CENTER',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt2-q5',
        title: 'Chi nhánh nhiều thẻ',
        topic: 'HAVING',
        difficulty: 'Trung bình',
        prompt: "Đếm thẻ theo BRANCH_ID, giữ nhóm COUNT(*) > 2. Hiển thị BRANCH_ID và so_the.",
        solutionSql:
          "SELECT BRANCH_ID, COUNT(*) AS so_the FROM IST_ISS_ENTITY WHERE ENTITY_TYPE = 'CARD' GROUP BY BRANCH_ID HAVING COUNT(*) > 2",
        orderMatters: false,
      },
    ],
  },
  {
    id: 'kt-nang-cao',
    slug: 'nang-cao',
    title: 'Kiểm tra nâng cao',
    level: 'Nâng cao',
    summary:
      'Trắc nghiệm HAVING, NOT EXISTS, UNION, CTE theo logic inquiry và phát hành, rồi 5 câu viết SQL.',
    minutes: 30,
    questions: [
      {
        kind: 'choice',
        id: 'kt3-t1',
        title: 'HAVING COUNT = 2',
        topic: 'HAVING',
        difficulty: 'Khó',
        prompt: 'Vì sao tìm thẻ thuộc cả CIF và tài khoản phải GROUP BY ENTITY_ID?',
        options: [
          { id: 'a', text: 'Vì mỗi quan hệ CUST hoặc ACCT là một dòng, cần đếm đủ hai dòng cùng token' },
          { id: 'b', text: 'Vì GROUP BY làm tăng số dư' },
          { id: 'c', text: 'Vì Oracle bắt buộc GROUP BY với mọi SELECT' },
          { id: 'd', text: 'Vì ENTITY_ID không so sánh được bằng WHERE' },
        ],
        correctOptionId: 'a',
        explanation: 'Một token có nhiều dòng quan hệ. HAVING COUNT(*) = 2 giữ token khớp cả hai mã.',
      },
      {
        kind: 'choice',
        id: 'kt3-t2',
        title: 'NOT EXISTS khách chưa thẻ',
        topic: 'NOT EXISTS',
        difficulty: 'Khó',
        prompt: 'Muốn lấy khách chưa có thẻ, cách nào đúng?',
        options: [
          { id: 'a', text: 'INNER JOIN rồi WHERE REL_ID IS NULL' },
          { id: 'b', text: 'NOT EXISTS dòng IST_ENTITY_REL CARD/CUST của khách đó' },
          { id: 'c', text: 'WHERE CARDINDICATOR = 0' },
          { id: 'd', text: 'DELETE các khách đã có thẻ' },
        ],
        correctOptionId: 'b',
        explanation: 'INNER JOIN loại khách không có quan hệ. NOT EXISTS giữ đúng khách chưa có thẻ.',
      },
      {
        kind: 'choice',
        id: 'kt3-t3',
        title: 'Khóa vĩnh viễn',
        topic: 'NOT IN',
        difficulty: 'Khó',
        prompt: "Khi đếm thẻ còn dùng được để phát hành, STATUS nào bị loại?",
        options: [
          { id: 'a', text: "Chỉ '50'" },
          { id: 'b', text: "'41','42','43','54','60'" },
          { id: 'c', text: "Chỉ 'A'" },
          { id: 'd', text: "Chỉ 'S'" },
        ],
        correctOptionId: 'b',
        explanation: 'Phát hành loại thẻ mất, đánh cắp, gian lận, hết hạn, đóng.',
      },
      {
        kind: 'choice',
        id: 'kt3-t4',
        title: 'UNION token',
        topic: 'UNION',
        difficulty: 'Khó',
        prompt: 'UNION khác UNION ALL thế nào?',
        options: [
          { id: 'a', text: 'UNION giữ dòng trùng, UNION ALL loại trùng' },
          { id: 'b', text: 'UNION loại dòng trùng, UNION ALL giữ mọi dòng' },
          { id: 'c', text: 'Hai lệnh luôn cho cùng số dòng' },
          { id: 'd', text: 'UNION chỉ chạy trên một bảng' },
        ],
        correctOptionId: 'b',
        explanation: 'UNION gom hai tập và loại token trùng. UNION ALL giữ cả dòng trùng.',
      },
      {
        kind: 'choice',
        id: 'kt3-t5',
        title: 'CTE phí',
        topic: 'CTE',
        difficulty: 'Khó',
        prompt: 'WITH dùng để làm gì khi so tổng phí từng thẻ với trung bình?',
        options: [
          { id: 'a', text: 'Đặt tên cho kết quả tổng phí để truy vấn ngoài đọc lại' },
          { id: 'b', text: 'Tạo bảng vĩnh viễn trên đĩa' },
          { id: 'c', text: 'Khóa giao dịch phí' },
          { id: 'd', text: 'Thay thế JOIN' },
        ],
        correctOptionId: 'a',
        explanation: 'CTE đặt tên một kết quả trung gian. Truy vấn ngoài lọc tổng cao hơn AVG.',
      },
      {
        kind: 'sql',
        id: 'kt3-q1',
        title: 'Thẻ CIF và tài khoản',
        topic: 'HAVING',
        difficulty: 'Khó',
        prompt:
          "Lấy ENTITY_ID của thẻ thuộc cả CIF 1000000002 và tài khoản ACC0000000003.",
        solutionSql:
          "SELECT ENTITY_ID FROM IST_ENTITY_REL WHERE ENTITY_TYPE = 'CARD' AND REL_TYPE IN ('CUST','ACCT') AND REL_ID IN ('1000000002','ACC0000000003') GROUP BY ENTITY_ID HAVING COUNT(*) = 2",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt3-q2',
        title: 'Khách chưa có thẻ',
        topic: 'NOT EXISTS',
        difficulty: 'Khó',
        prompt: 'Lấy CUSTOMER_NAME của khách chưa có thẻ.',
        solutionSql:
          "SELECT c.CUSTOMER_NAME FROM CMS_CUSTOMER_EXT c WHERE NOT EXISTS (SELECT 1 FROM IST_ENTITY_REL r WHERE r.ENTITY_TYPE = 'CARD' AND r.REL_TYPE = 'CUST' AND r.REL_ID = c.ENTITY_ID)",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt3-q3',
        title: 'Sản phẩm chưa phát hành',
        topic: 'NOT EXISTS',
        difficulty: 'Khó',
        prompt: 'Lấy PRODUCT_CODE của sản phẩm chưa có thẻ trên IST_CARD_EXT.',
        solutionSql:
          'SELECT p.PRODUCT_CODE FROM CMS_PRODUCT p WHERE NOT EXISTS (SELECT 1 FROM IST_CARD_EXT x WHERE x.PRODUCT_ID = p.PRODUCT_CODE AND x.CARD_BIN = p.BIN)',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt3-q4',
        title: 'UNION CIF và tài khoản',
        topic: 'UNION',
        difficulty: 'Khó',
        prompt:
          "Lấy token thẻ thuộc CIF 1000000001 UNION token thuộc tài khoản ACC0000000002.",
        solutionSql:
          "SELECT ENTITY_ID FROM IST_ENTITY_REL WHERE ENTITY_TYPE = 'CARD' AND REL_TYPE = 'CUST' AND REL_ID = '1000000001' UNION SELECT ENTITY_ID FROM IST_ENTITY_REL WHERE ENTITY_TYPE = 'CARD' AND REL_TYPE = 'ACCT' AND REL_ID = 'ACC0000000002'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt3-q5',
        title: 'CTE thẻ hoạt động',
        topic: 'CTE',
        difficulty: 'Khó',
        prompt:
          "Dùng CTE đếm thẻ STATUS = '50' theo BRANCH_ID, rồi lấy BRANCH_NAME và so_the, sắp so_the giảm dần. Thứ tự dòng được chấm.",
        solutionSql:
          "WITH the AS (SELECT BRANCH_ID, COUNT(*) AS so_the FROM IST_ISS_ENTITY WHERE ENTITY_TYPE = 'CARD' AND STATUS = '50' GROUP BY BRANCH_ID) SELECT b.BRANCH_NAME, t.so_the FROM the t JOIN IST_BRANCH b ON b.BRANCH_ID = t.BRANCH_ID ORDER BY t.so_the DESC",
        orderMatters: true,
      },
    ],
  },
];

export function getTest(slug: string): CourseTest | undefined {
  return TESTS.find((item) => item.slug === slug);
}

export function countTestQuestions(): number {
  return TESTS.reduce((sum, item) => sum + item.questions.length, 0);
}

export function countByDifficulty(
  questions: TestQuestion[],
): Record<TestDifficulty, number> {
  return {
    Dễ: questions.filter((item) => item.difficulty === 'Dễ').length,
    'Trung bình': questions.filter((item) => item.difficulty === 'Trung bình')
      .length,
    Khó: questions.filter((item) => item.difficulty === 'Khó').length,
  };
}

export function countByKind(
  questions: TestQuestion[],
): Record<TestQuestionKind, number> {
  return {
    sql: questions.filter((item) => item.kind === 'sql').length,
    choice: questions.filter((item) => item.kind === 'choice').length,
  };
}

export function isAnswered(question: TestQuestion, answer: string | undefined): boolean {
  if (question.kind === 'choice') return Boolean(answer);
  return Boolean((answer ?? '').trim());
}

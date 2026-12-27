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
      'Đề cuối khóa gồm 10 câu trắc nghiệm lý thuyết và 30 câu viết SQL: 15 câu dễ, 10 câu trung bình và 5 câu khó, trải từ SELECT đến JOIN, truy vấn con và hàm cửa sổ.',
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
        explanation:
          'SELECT không sửa dữ liệu. Nó chỉ trả về một bảng kết quả từ những gì bạn hỏi.',
      },
      {
        kind: 'choice',
        id: 'kth-t02',
        title: 'Chuỗi trong WHERE',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: "Khi so sánh city với 'Hà Nội', giá trị chữ phải viết thế nào?",
        options: [
          { id: 'a', text: 'Để trần, không cần dấu gì' },
          { id: 'b', text: 'Đặt trong nháy kép, giống JavaScript' },
          { id: 'c', text: 'Đặt trong nháy đơn' },
          { id: 'd', text: 'Đặt trong dấu ngoặc vuông' },
        ],
        correctOptionId: 'c',
        explanation:
          "Số viết trần. Chuỗi và ngày phải nằm trong nháy đơn, ví dụ city = 'Hà Nội'.",
      },
      {
        kind: 'choice',
        id: 'kth-t03',
        title: 'DISTINCT trên một cột',
        topic: 'DISTINCT',
        difficulty: 'Dễ',
        prompt: 'SELECT DISTINCT city FROM customers cho ra kết quả nào?',
        options: [
          { id: 'a', text: 'Mỗi khách một dòng, kể cả khi cùng thành phố' },
          { id: 'b', text: 'Mỗi thành phố xuất hiện đúng một lần' },
          { id: 'c', text: 'Chỉ thành phố có đúng một khách' },
          { id: 'd', text: 'Danh sách thành phố đã sắp xếp giảm dần' },
        ],
        correctOptionId: 'b',
        explanation:
          'DISTINCT gom các giá trị giống hệt nhau thành một dòng. Hà Nội chỉ còn một lần dù có nhiều khách.',
      },
      {
        kind: 'choice',
        id: 'kth-t04',
        title: 'BETWEEN gồm hai đầu',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: 'BETWEEN 10000000 AND 100000000 giữ những số dư nào?',
        options: [
          { id: 'a', text: 'Lớn hơn 10 triệu và nhỏ hơn 100 triệu, không lấy hai đầu' },
          { id: 'b', text: 'Từ 10 triệu đến 100 triệu, gồm cả hai đầu mút' },
          { id: 'c', text: 'Chỉ đúng 10 triệu hoặc đúng 100 triệu' },
          { id: 'd', text: 'Mọi số dư khác 0' },
        ],
        correctOptionId: 'b',
        explanation:
          'BETWEEN a AND b tương đương >= a và <= b, nên lấy cả hai đầu mút.',
      },
      {
        kind: 'choice',
        id: 'kth-t05',
        title: 'LIMIT cần ORDER BY',
        topic: 'ORDER BY · LIMIT',
        difficulty: 'Dễ',
        prompt: 'Vì sao LIMIT 5 không tự lấy 5 tài khoản số dư cao nhất?',
        options: [
          { id: 'a', text: 'LIMIT luôn sắp số dư giảm dần trước khi cắt' },
          { id: 'b', text: 'Không có ORDER BY thì 5 dòng đầu không phải top 5' },
          { id: 'c', text: 'LIMIT chỉ chạy được với cột chữ' },
          { id: 'd', text: 'Phải dùng GROUP BY thay cho ORDER BY' },
        ],
        correctOptionId: 'b',
        explanation:
          'LIMIT chỉ cắt kết quả còn N dòng đầu. Muốn đó là top N thì phải ORDER BY trước.',
      },
      {
        kind: 'choice',
        id: 'kth-t06',
        title: 'Cột trong GROUP BY',
        topic: 'GROUP BY',
        difficulty: 'Trung bình',
        prompt:
          'SELECT account_type, COUNT(*) FROM accounts GROUP BY account_type. Cột account_type phải có trong GROUP BY vì sao?',
        options: [
          { id: 'a', text: 'Vì mọi cột trong SELECT đều phải nằm trong GROUP BY' },
          { id: 'b', text: 'Vì cột hiện ra mà không nằm trong hàm tổng hợp thì phải gom theo cột đó' },
          { id: 'c', text: 'Vì COUNT(*) chỉ đếm được cột chữ' },
          { id: 'd', text: 'Vì SQLite bắt buộc GROUP BY đứng trước FROM' },
        ],
        correctOptionId: 'b',
        explanation:
          'Cột nào hiện trong SELECT mà không nằm trong hàm tổng hợp thì phải có trong GROUP BY.',
      },
      {
        kind: 'choice',
        id: 'kth-t07',
        title: 'INNER JOIN bỏ phía không cặp',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt:
          'JOIN customers với accounts theo customer_id. Khách chưa mở tài khoản sẽ thế nào?',
        options: [
          { id: 'a', text: 'Vẫn còn một dòng, account_number là NULL' },
          { id: 'b', text: 'Biến mất khỏi kết quả vì INNER JOIN chỉ giữ dòng có cặp' },
          { id: 'c', text: 'Hiện hai lần vì thiếu khóa' },
          { id: 'd', text: 'Được gán tài khoản đầu tiên trong bảng' },
        ],
        correctOptionId: 'b',
        explanation:
          'JOIN viết tắt của INNER JOIN: chỉ giữ dòng tìm được cặp ở cả hai bảng. Muốn giữ khách chưa có tài khoản thì dùng LEFT JOIN.',
      },
      {
        kind: 'choice',
        id: 'kth-t08',
        title: 'WHERE chạy trước GROUP BY',
        topic: 'WHERE · GROUP BY',
        difficulty: 'Trung bình',
        prompt:
          "Muốn đếm giao dịch ATM theo từng txn_type, điều kiện channel = 'ATM' đặt ở đâu?",
        options: [
          { id: 'a', text: 'HAVING, vì đã có GROUP BY' },
          { id: 'b', text: 'WHERE, để bỏ dòng trước khi chia nhóm' },
          { id: 'c', text: 'ORDER BY, để sắp kênh ATM lên đầu' },
          { id: 'd', text: 'SELECT, vì điều kiện phải nằm cạnh COUNT' },
        ],
        correctOptionId: 'b',
        explanation:
          'WHERE lọc từng dòng trước khi GROUP BY. HAVING chỉ dùng khi điều kiện là một con số đã tổng hợp.',
      },
      {
        kind: 'choice',
        id: 'kth-t09',
        title: 'Hàm cửa sổ giữ từng dòng',
        topic: 'Window',
        difficulty: 'Khó',
        prompt: 'RANK() OVER (ORDER BY balance DESC) khác GROUP BY ở điểm nào?',
        options: [
          { id: 'a', text: 'Cửa sổ gom mỗi loại tài khoản thành một dòng' },
          { id: 'b', text: 'Cửa sổ tính hạng nhưng vẫn giữ nguyên từng dòng tài khoản' },
          { id: 'c', text: 'Cửa sổ xóa các dòng số dư thấp' },
          { id: 'd', text: 'Cửa sổ chỉ chạy khi không có FROM' },
        ],
        correctOptionId: 'b',
        explanation:
          'GROUP BY làm nhiều dòng thành một dòng. Hàm cửa sổ thêm cột tính trên một nhóm dòng mà không làm mất dòng gốc.',
      },
      {
        kind: 'choice',
        id: 'kth-t10',
        title: 'Không lọc hạng trong cùng WHERE',
        topic: 'Window',
        difficulty: 'Khó',
        prompt:
          'Vì sao không viết WHERE hang = 1 ngay trong câu đã tạo cột hang bằng ROW_NUMBER()?',
        options: [
          { id: 'a', text: 'WHERE chạy trước khi cột cửa sổ được tính' },
          { id: 'b', text: 'ROW_NUMBER không trả về số 1' },
          { id: 'c', text: 'SQLite cấm WHERE khi có OVER' },
          { id: 'd', text: 'Hạng chỉ so sánh được với chuỗi' },
        ],
        correctOptionId: 'a',
        explanation:
          'WHERE lọc trước khi cửa sổ nhìn thấy dòng. Muốn lọc theo hạng, bọc câu trong CTE rồi WHERE hang = 1 ở ngoài.',
      },
      {
        kind: 'sql',
        id: 'kth-q01',
        title: 'Hồ sơ khách hàng',
        topic: 'SELECT',
        difficulty: 'Dễ',
        prompt: 'Lấy full_name, email và city của tất cả khách hàng.',
        solutionSql: 'SELECT full_name, email, city FROM customers',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q02',
        title: 'Tài khoản USD',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt:
          "Lấy account_number và balance của các tài khoản có currency = 'USD'.",
        solutionSql:
          "SELECT account_number, balance FROM accounts WHERE currency = 'USD'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q03',
        title: 'Khách chưa có email',
        topic: 'WHERE · NULL',
        difficulty: 'Dễ',
        prompt: 'Lấy full_name của các khách hàng chưa có email.',
        solutionSql: 'SELECT full_name FROM customers WHERE email IS NULL',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q04',
        title: 'Khoản vay nợ xấu',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt:
          "Lấy loan_id và principal của các khoản vay có status = 'DEFAULT'.",
        solutionSql:
          "SELECT loan_id, principal FROM loans WHERE status = 'DEFAULT'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q05',
        title: 'Các kênh giao dịch',
        topic: 'DISTINCT',
        difficulty: 'Dễ',
        prompt: 'Lấy danh sách channel khác nhau trong bảng transactions.',
        solutionSql: 'SELECT DISTINCT channel FROM transactions',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q06',
        title: 'Bốn tài khoản mở gần nhất',
        topic: 'ORDER BY · LIMIT',
        difficulty: 'Dễ',
        prompt:
          'Lấy account_number và opened_date của 4 tài khoản mở gần nhất, sắp xếp ngày mở giảm dần. (Thứ tự dòng được chấm.)',
        solutionSql:
          'SELECT account_number, opened_date FROM accounts ORDER BY opened_date DESC LIMIT 4',
        orderMatters: true,
      },
      {
        kind: 'sql',
        id: 'kth-q07',
        title: 'Đếm khách hàng',
        topic: 'COUNT',
        difficulty: 'Dễ',
        prompt: 'Đếm tổng số khách hàng. Đặt bí danh cột là so_kh.',
        solutionSql: 'SELECT COUNT(*) AS so_kh FROM customers',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q08',
        title: 'Tổng tiền rút',
        topic: 'SUM · WHERE',
        difficulty: 'Dễ',
        prompt:
          "Tính tổng amount của các giao dịch txn_type = 'WITHDRAWAL'. Đặt bí danh cột là tong.",
        solutionSql:
          "SELECT SUM(amount) AS tong FROM transactions WHERE txn_type = 'WITHDRAWAL'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q09',
        title: 'Giao dịch viên',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt:
          "Lấy full_name và salary của nhân viên có role = 'Teller'.",
        solutionSql:
          "SELECT full_name, salary FROM employees WHERE role = 'Teller'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q10',
        title: 'Thẻ Visa',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt:
          "Lấy card_number và expiry_date của các thẻ có brand = 'VISA'.",
        solutionSql:
          "SELECT card_number, expiry_date FROM cards WHERE brand = 'VISA'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q11',
        title: 'Giao dịch trong khoảng tiền',
        topic: 'BETWEEN',
        difficulty: 'Dễ',
        prompt:
          'Lấy txn_id và amount của các giao dịch có amount từ 1000000 đến 5000000.',
        solutionSql:
          'SELECT txn_id, amount FROM transactions WHERE amount BETWEEN 1000000 AND 5000000',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q12',
        title: 'Khách họ Nguyễn',
        topic: 'LIKE',
        difficulty: 'Dễ',
        prompt:
          "Lấy full_name của khách hàng có họ tên bắt đầu bằng 'Nguyễn'.",
        solutionSql:
          "SELECT full_name FROM customers WHERE full_name LIKE 'Nguyễn%'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q13',
        title: 'Chi nhánh Hải Phòng',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt:
          "Lấy branch_name của chi nhánh đặt tại 'Hải Phòng'.",
        solutionSql:
          "SELECT branch_name FROM branches WHERE city = 'Hải Phòng'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q14',
        title: 'Tài khoản ngủ hoặc đã đóng',
        topic: 'IN',
        difficulty: 'Dễ',
        prompt:
          "Lấy account_number và status của các tài khoản có status là 'DORMANT' hoặc 'CLOSED'.",
        solutionSql:
          "SELECT account_number, status FROM accounts WHERE status IN ('DORMANT', 'CLOSED')",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q15',
        title: 'Khoản vay lớn nhất và nhỏ nhất',
        topic: 'MAX · MIN',
        difficulty: 'Dễ',
        prompt:
          'Lấy principal lớn nhất và nhỏ nhất trong bảng loans. Đặt bí danh lần lượt là max_vay và min_vay.',
        solutionSql:
          'SELECT MAX(principal) AS max_vay, MIN(principal) AS min_vay FROM loans',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q16',
        title: 'Số dư trung bình theo loại tài khoản',
        topic: 'GROUP BY',
        difficulty: 'Trung bình',
        prompt:
          'Với mỗi account_type, đếm số tài khoản và tính số dư trung bình. Hiển thị account_type, so_tk và so_du_tb.',
        solutionSql:
          'SELECT account_type, COUNT(*) AS so_tk, AVG(balance) AS so_du_tb FROM accounts GROUP BY account_type',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q17',
        title: 'Khoản vay kèm tên khách',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt:
          'Lấy full_name của khách, loan_type và principal của từng khoản vay.',
        solutionSql:
          'SELECT c.full_name, l.loan_type, l.principal FROM loans l JOIN customers c ON c.customer_id = l.customer_id',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q18',
        title: 'Số nhân viên theo chi nhánh',
        topic: 'JOIN · GROUP BY',
        difficulty: 'Trung bình',
        prompt:
          'Đếm số nhân viên theo từng chi nhánh. Hiển thị branch_name và so_nv.',
        solutionSql:
          'SELECT b.branch_name, COUNT(*) AS so_nv FROM employees e JOIN branches b ON b.branch_id = e.branch_id GROUP BY b.branch_name',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q19',
        title: 'Tiền gửi theo kênh',
        topic: 'WHERE · GROUP BY',
        difficulty: 'Trung bình',
        prompt:
          "Tính tổng amount của giao dịch txn_type = 'DEPOSIT' theo từng channel. Hiển thị channel và tong.",
        solutionSql:
          "SELECT channel, SUM(amount) AS tong FROM transactions WHERE txn_type = 'DEPOSIT' GROUP BY channel",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q20',
        title: 'Khách có từ hai tài khoản',
        topic: 'HAVING',
        difficulty: 'Trung bình',
        prompt:
          'Tìm customer_id của khách có từ 2 tài khoản trở lên, kèm so_tk.',
        solutionSql:
          'SELECT customer_id, COUNT(*) AS so_tk FROM accounts GROUP BY customer_id HAVING COUNT(*) >= 2',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q21',
        title: 'Thẻ đang hoạt động kèm số tài khoản',
        topic: 'JOIN · WHERE',
        difficulty: 'Trung bình',
        prompt:
          "Lấy account_number, card_number và brand của các thẻ có status = 'ACTIVE'.",
        solutionSql:
          "SELECT a.account_number, ca.card_number, ca.brand FROM cards ca JOIN accounts a ON a.account_id = ca.account_id WHERE ca.status = 'ACTIVE'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q22',
        title: 'Loại giao dịch phát sinh nhiều',
        topic: 'HAVING',
        difficulty: 'Trung bình',
        prompt:
          'Tìm txn_type có từ 3 giao dịch trở lên, kèm so_gd.',
        solutionSql:
          'SELECT txn_type, COUNT(*) AS so_gd FROM transactions GROUP BY txn_type HAVING COUNT(*) >= 3',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q23',
        title: 'Nhân viên và thành phố chi nhánh',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt: 'Lấy full_name của nhân viên và city của chi nhánh họ đang làm.',
        solutionSql:
          'SELECT e.full_name, b.city FROM employees e JOIN branches b ON b.branch_id = e.branch_id',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q24',
        title: 'Nhãn số dư âm',
        topic: 'CASE',
        difficulty: 'Trung bình',
        prompt:
          "Với mỗi tài khoản, hiển thị account_number và tinh_trang. tinh_trang = 'Âm' khi balance < 0, ngược lại 'Không âm'.",
        solutionSql:
          "SELECT account_number, CASE WHEN balance < 0 THEN 'Âm' ELSE 'Không âm' END AS tinh_trang FROM accounts",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q25',
        title: 'Số giao dịch theo tháng',
        topic: 'strftime · GROUP BY',
        difficulty: 'Trung bình',
        prompt:
          "Đếm số giao dịch theo từng tháng. Hiển thị thang dạng YYYY-MM và so_gd, sắp xếp thang tăng dần. (Thứ tự dòng được chấm.)",
        solutionSql:
          "SELECT strftime('%Y-%m', txn_date) AS thang, COUNT(*) AS so_gd FROM transactions GROUP BY strftime('%Y-%m', txn_date) ORDER BY thang",
        orderMatters: true,
      },
      {
        kind: 'sql',
        id: 'kth-q26',
        title: 'Khách chưa từng vay',
        topic: 'NOT IN',
        difficulty: 'Khó',
        prompt:
          'Lấy full_name của khách hàng chưa có khoản vay nào.',
        solutionSql:
          'SELECT full_name FROM customers WHERE customer_id NOT IN (SELECT customer_id FROM loans)',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q27',
        title: 'Tài khoản chưa phát hành thẻ',
        topic: 'NOT EXISTS',
        difficulty: 'Khó',
        prompt: 'Lấy account_number của tài khoản chưa có thẻ nào.',
        solutionSql:
          'SELECT a.account_number FROM accounts a WHERE NOT EXISTS (SELECT 1 FROM cards c WHERE c.account_id = a.account_id)',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q28',
        title: 'Mọi khách và số tài khoản',
        topic: 'LEFT JOIN',
        difficulty: 'Khó',
        prompt:
          'Liệt kê full_name của mọi khách hàng kèm so_tk. Khách chưa có tài khoản vẫn hiện, với so_tk = 0.',
        solutionSql:
          'SELECT c.full_name, COUNT(a.account_id) AS so_tk FROM customers c LEFT JOIN accounts a ON a.customer_id = c.customer_id GROUP BY c.full_name',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q29',
        title: 'Hạng số dư trong từng loại tài khoản',
        topic: 'Window · ROW_NUMBER',
        difficulty: 'Khó',
        prompt:
          'Với mỗi tài khoản, hiển thị account_number, account_type, balance và hang. hang dùng ROW_NUMBER() theo balance giảm dần trong từng account_type.',
        solutionSql:
          'SELECT account_number, account_type, balance, ROW_NUMBER() OVER (PARTITION BY account_type ORDER BY balance DESC) AS hang FROM accounts',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kth-q30',
        title: 'Nhân viên và người quản lý',
        topic: 'Self JOIN',
        difficulty: 'Khó',
        prompt:
          'Lấy tên nhân viên và tên người quản lý trực tiếp. Chỉ giữ nhân viên có quản lý. Hiển thị nhan_vien và quan_ly.',
        solutionSql:
          'SELECT e.full_name AS nhan_vien, m.full_name AS quan_ly FROM employees e JOIN employees m ON m.employee_id = e.manager_id',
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
      'Trắc nghiệm lý thuyết về SELECT, WHERE, NULL, ORDER BY và LIKE, rồi 5 câu viết SQL trên chi nhánh, khách hàng, thẻ và nhân viên.',
    minutes: 20,
    questions: [
      {
        kind: 'choice',
        id: 'kt1-t1',
        title: 'Chọn đúng các cột',
        topic: 'SELECT',
        difficulty: 'Dễ',
        prompt: 'Câu lệnh nào chỉ lấy full_name và city từ bảng customers?',
        options: [
          { id: 'a', text: 'SELECT customers FROM full_name, city' },
          { id: 'b', text: 'SELECT full_name, city FROM customers' },
          { id: 'c', text: 'GET full_name, city FROM customers' },
          { id: 'd', text: 'SELECT * FROM customers WHERE full_name, city' },
        ],
        correctOptionId: 'b',
        explanation:
          'SELECT liệt kê cột cần xem, FROM chỉ bảng. Thứ tự cột trong SELECT chính là thứ tự cột kết quả.',
      },
      {
        kind: 'choice',
        id: 'kt1-t2',
        title: 'Lọc giá trị NULL',
        topic: 'NULL',
        difficulty: 'Dễ',
        prompt: 'Khách chưa có email được lưu là NULL. Điều kiện nào giữ đúng những khách đó?',
        options: [
          { id: 'a', text: 'WHERE email = NULL' },
          { id: 'b', text: "WHERE email = ''" },
          { id: 'c', text: 'WHERE email IS NULL' },
          { id: 'd', text: 'WHERE email <> NULL' },
        ],
        correctOptionId: 'c',
        explanation:
          'NULL nghĩa là không có thông tin. Phép = NULL không bao giờ đúng, phải dùng IS NULL hoặc IS NOT NULL.',
      },
      {
        kind: 'choice',
        id: 'kt1-t3',
        title: 'AND được xét trước OR',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt: 'Không có ngoặc, AND và OR được xét theo thứ tự nào?',
        options: [
          { id: 'a', text: 'OR trước AND' },
          { id: 'b', text: 'AND trước OR' },
          { id: 'c', text: 'Từ phải sang trái' },
          { id: 'd', text: 'Theo đúng thứ tự viết, không có ưu tiên' },
        ],
        correctOptionId: 'b',
        explanation:
          'AND được xét trước OR, giống nhân trước cộng. Muốn nhóm điều kiện thì khoanh bằng ngoặc.',
      },
      {
        kind: 'choice',
        id: 'kt1-t4',
        title: 'Top N cần sắp rồi cắt',
        topic: 'ORDER BY · LIMIT',
        difficulty: 'Dễ',
        prompt: 'Muốn lấy 5 tài khoản số dư cao nhất, cần kết hợp gì?',
        options: [
          { id: 'a', text: 'WHERE balance DESC LIMIT 5' },
          { id: 'b', text: 'ORDER BY balance DESC LIMIT 5' },
          { id: 'c', text: 'GROUP BY balance LIMIT 5' },
          { id: 'd', text: 'LIMIT 5 rồi mới ORDER BY' },
        ],
        correctOptionId: 'b',
        explanation:
          'ORDER BY viết trước LIMIT. DESC sắp giảm dần, LIMIT 5 lấy năm dòng đầu sau khi đã sắp.',
      },
      {
        kind: 'choice',
        id: 'kt1-t5',
        title: 'LIKE với dấu phần trăm',
        topic: 'LIKE',
        difficulty: 'Dễ',
        prompt: "Mẫu LIKE 'Nguyễn%' khớp với giá trị nào?",
        options: [
          { id: 'a', text: 'Chỉ đúng chữ Nguyễn' },
          { id: 'b', text: 'Họ tên bắt đầu bằng Nguyễn' },
          { id: 'c', text: 'Họ tên chứa đúng một ký tự sau Nguyễn' },
          { id: 'd', text: 'Họ tên kết thúc bằng Nguyễn' },
        ],
        correctOptionId: 'b',
        explanation:
          '% là một chuỗi bất kỳ kể cả rỗng. _ mới là đúng một ký tự.',
      },
      {
        kind: 'sql',
        id: 'kt1-q1',
        title: 'Danh sách chi nhánh',
        topic: 'SELECT',
        difficulty: 'Dễ',
        prompt:
          'Lấy branch_code, branch_name và city của tất cả chi nhánh.',
        solutionSql: 'SELECT branch_code, branch_name, city FROM branches',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt1-q2',
        title: 'Khách ở Đà Nẵng',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt:
          "Lấy full_name và phone của các khách hàng sống ở 'Đà Nẵng'.",
        solutionSql:
          "SELECT full_name, phone FROM customers WHERE city = 'Đà Nẵng'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt1-q3',
        title: 'Thẻ bị khóa',
        topic: 'WHERE',
        difficulty: 'Dễ',
        prompt:
          "Lấy card_number và brand của các thẻ có status = 'BLOCKED'.",
        solutionSql:
          "SELECT card_number, brand FROM cards WHERE status = 'BLOCKED'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt1-q4',
        title: 'Ba nhân viên lương cao nhất',
        topic: 'ORDER BY · LIMIT',
        difficulty: 'Dễ',
        prompt:
          'Lấy full_name và salary của 3 nhân viên có lương cao nhất, sắp xếp lương giảm dần. (Thứ tự dòng được chấm.)',
        solutionSql:
          'SELECT full_name, salary FROM employees ORDER BY salary DESC LIMIT 3',
        orderMatters: true,
      },
      {
        kind: 'sql',
        id: 'kt1-q5',
        title: 'Thành phố có chi nhánh',
        topic: 'DISTINCT',
        difficulty: 'Dễ',
        prompt: 'Lấy danh sách city khác nhau của các chi nhánh.',
        solutionSql: 'SELECT DISTINCT city FROM branches',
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
      'Trắc nghiệm lý thuyết về COUNT, HAVING, LEFT JOIN, CASE và IFNULL, rồi 5 câu viết SQL trên thẻ, tài khoản, khoản vay và khách hàng.',
    minutes: 25,
    questions: [
      {
        kind: 'choice',
        id: 'kt2-t1',
        title: 'COUNT một cột bỏ NULL',
        topic: 'COUNT',
        difficulty: 'Trung bình',
        prompt: 'COUNT(email) trên bảng customers đếm gì?',
        options: [
          { id: 'a', text: 'Mọi dòng khách, kể cả email NULL' },
          { id: 'b', text: 'Số email khác nhau' },
          { id: 'c', text: 'Số khách có email không phải NULL' },
          { id: 'd', text: 'Số ký tự của cột email' },
        ],
        correctOptionId: 'c',
        explanation:
          'COUNT(*) đếm dòng. COUNT(email) chỉ đếm những dòng mà email không phải NULL.',
      },
      {
        kind: 'choice',
        id: 'kt2-t2',
        title: 'Điều kiện trên nhóm',
        topic: 'HAVING',
        difficulty: 'Trung bình',
        prompt: 'Điều kiện COUNT(*) > 1 sau khi gom nhóm phải đặt ở đâu?',
        options: [
          { id: 'a', text: 'WHERE COUNT(*) > 1' },
          { id: 'b', text: 'HAVING COUNT(*) > 1' },
          { id: 'c', text: 'SELECT COUNT(*) > 1' },
          { id: 'd', text: 'ORDER BY COUNT(*) > 1' },
        ],
        correctOptionId: 'b',
        explanation:
          'WHERE lọc từng dòng, lúc đó COUNT chưa tính được. HAVING lọc sau khi đã đếm xong từng nhóm.',
      },
      {
        kind: 'choice',
        id: 'kt2-t3',
        title: 'LEFT JOIN giữ bảng trái',
        topic: 'LEFT JOIN',
        difficulty: 'Trung bình',
        prompt: 'LEFT JOIN customers với accounts giữ lại những dòng nào?',
        options: [
          { id: 'a', text: 'Chỉ khách đã có tài khoản' },
          { id: 'b', text: 'Mọi khách, kể cả khách chưa có tài khoản' },
          { id: 'c', text: 'Chỉ tài khoản không có chủ' },
          { id: 'd', text: 'Chỉ những dòng khớp ở cả hai bảng' },
        ],
        correctOptionId: 'b',
        explanation:
          'LEFT JOIN giữ mọi dòng của bảng bên trái. Cột bên phải là NULL nếu không có cặp.',
      },
      {
        kind: 'choice',
        id: 'kt2-t4',
        title: 'CASE dừng ở nhánh đầu đúng',
        topic: 'CASE',
        difficulty: 'Trung bình',
        prompt: 'CASE xét các nhánh WHEN theo cách nào?',
        options: [
          { id: 'a', text: 'Chọn nhánh có điều kiện dài nhất' },
          { id: 'b', text: 'Xét từ trên xuống và dừng ở WHEN đầu tiên đúng' },
          { id: 'c', text: 'Xét hết mọi WHEN rồi lấy nhánh cuối' },
          { id: 'd', text: 'Bỏ qua ELSE nếu đã có WHEN' },
        ],
        correctOptionId: 'b',
        explanation:
          'Máy xét WHEN từ trên xuống và dừng ở điều kiện đầu tiên đúng. Vì vậy nhánh chặt hơn phải đứng trước.',
      },
      {
        kind: 'choice',
        id: 'kt2-t5',
        title: 'IFNULL thay giá trị thiếu',
        topic: 'IFNULL',
        difficulty: 'Trung bình',
        prompt: "IFNULL(email, 'chưa có') làm gì?",
        options: [
          { id: 'a', text: 'Xóa email NULL khỏi bảng' },
          { id: 'b', text: "Trả về email nếu có, còn NULL thì trả 'chưa có'" },
          { id: 'c', text: 'Chỉ giữ khách chưa có email' },
          { id: 'd', text: "Đổi mọi email thành 'chưa có'" },
        ],
        correctOptionId: 'b',
        explanation:
          'IFNULL không sửa bảng. Nó chỉ đổi giá trị trên kết quả khi ô đang là NULL.',
      },
      {
        kind: 'sql',
        id: 'kt2-q1',
        title: 'Số thẻ theo thương hiệu',
        topic: 'GROUP BY',
        difficulty: 'Trung bình',
        prompt:
          'Đếm số thẻ theo từng brand. Hiển thị brand và so_the.',
        solutionSql:
          'SELECT brand, COUNT(*) AS so_the FROM cards GROUP BY brand',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt2-q2',
        title: 'Chi nhánh số dư hoạt động lớn',
        topic: 'JOIN · HAVING',
        difficulty: 'Trung bình',
        prompt:
          "Tính tổng số dư của các tài khoản status = 'ACTIVE' theo từng chi nhánh. Chỉ giữ chi nhánh có tổng trên 200000000. Hiển thị branch_name và tong.",
        solutionSql:
          "SELECT b.branch_name, SUM(a.balance) AS tong FROM accounts a JOIN branches b ON b.branch_id = a.branch_id WHERE a.status = 'ACTIVE' GROUP BY b.branch_name HAVING SUM(a.balance) > 200000000",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt2-q3',
        title: 'Chủ tài khoản thanh toán',
        topic: 'JOIN',
        difficulty: 'Trung bình',
        prompt:
          "Lấy full_name của khách và account_number của các tài khoản có account_type = 'CHECKING'.",
        solutionSql:
          "SELECT c.full_name, a.account_number FROM customers c JOIN accounts a ON a.customer_id = c.customer_id WHERE a.account_type = 'CHECKING'",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt2-q4',
        title: 'Phân loại quy mô khoản vay',
        topic: 'CASE',
        difficulty: 'Trung bình',
        prompt:
          "Với mỗi khoản vay, hiển thị loan_id, principal và muc. muc = 'Lớn' khi principal >= 1000000000, ngược lại muc = 'Nhỏ'.",
        solutionSql:
          "SELECT loan_id, principal, CASE WHEN principal >= 1000000000 THEN 'Lớn' ELSE 'Nhỏ' END AS muc FROM loans",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt2-q5',
        title: 'Email thay bằng chữ mặc định',
        topic: 'IFNULL',
        difficulty: 'Trung bình',
        prompt:
          "Lấy full_name và email của mọi khách. Nếu email trống thì hiện 'chưa cập nhật'. Đặt bí danh cột email là email.",
        solutionSql:
          "SELECT full_name, IFNULL(email, 'chưa cập nhật') AS email FROM customers",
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
      'Trắc nghiệm lý thuyết về truy vấn con, NOT IN, UNION, CTE và RANK, rồi 5 câu viết SQL trên tài khoản, giao dịch và khách hàng.',
    minutes: 30,
    questions: [
      {
        kind: 'choice',
        id: 'kt3-t1',
        title: 'Truy vấn vô hướng',
        topic: 'Subquery',
        difficulty: 'Khó',
        prompt: 'Truy vấn con dùng để so với AVG(balance) phải trả về gì?',
        options: [
          { id: 'a', text: 'Một cột và một dòng' },
          { id: 'b', text: 'Mọi cột của bảng accounts' },
          { id: 'c', text: 'Ít nhất hai dòng' },
          { id: 'd', text: 'Một bảng có cùng số dòng với câu ngoài' },
        ],
        correctOptionId: 'a',
        explanation:
          'Khi chỗ cần một con số, truy vấn con phải trả về đúng một cột và đúng một dòng.',
      },
      {
        kind: 'choice',
        id: 'kt3-t2',
        title: 'Bẫy NOT IN với NULL',
        topic: 'NOT IN',
        difficulty: 'Khó',
        prompt: 'Vì sao NOT IN dễ sai khi tập con có NULL?',
        options: [
          { id: 'a', text: 'NOT IN luôn bỏ qua NULL nên vẫn đúng' },
          { id: 'b', text: 'So sánh với NULL không xác định, nên NOT IN có thể không còn dòng nào đúng' },
          { id: 'c', text: 'SQLite tự đổi NULL thành 0' },
          { id: 'd', text: 'NOT IN chỉ chạy khi có ORDER BY' },
        ],
        correctOptionId: 'b',
        explanation:
          'Nếu tập con chứa dù chỉ một NULL, NOT IN không còn dòng nào đúng. Khi cột có thể trống, dùng NOT EXISTS.',
      },
      {
        kind: 'choice',
        id: 'kt3-t3',
        title: 'UNION xóa dòng trùng',
        topic: 'UNION',
        difficulty: 'Khó',
        prompt: 'UNION khác UNION ALL ở điểm nào?',
        options: [
          { id: 'a', text: 'UNION xóa dòng trùng, UNION ALL giữ dòng trùng' },
          { id: 'b', text: 'UNION chỉ ghép được hai bảng cùng tên' },
          { id: 'c', text: 'UNION ALL xóa dòng trùng' },
          { id: 'd', text: 'UNION không cần cùng số cột' },
        ],
        correctOptionId: 'a',
        explanation:
          'UNION ghép hai kết quả rồi xóa dòng trùng. UNION ALL giữ nguyên dòng trùng. Hai vế phải cùng số cột.',
      },
      {
        kind: 'choice',
        id: 'kt3-t4',
        title: 'CTE là bảng tạm trong câu lệnh',
        topic: 'CTE',
        difficulty: 'Khó',
        prompt: 'CTE bắt đầu bằng WITH dùng để làm gì?',
        options: [
          { id: 'a', text: 'Tạo bảng vĩnh viễn trên đĩa' },
          { id: 'b', text: 'Đặt tên cho một kết quả tạm, chỉ sống trong câu lệnh đó' },
          { id: 'c', text: 'Thay thế hoàn toàn JOIN' },
          { id: 'd', text: 'Khóa bảng để không ai sửa' },
        ],
        correctOptionId: 'b',
        explanation:
          'WITH tên AS (SELECT ...) tạo một bảng tạm chỉ sống trong câu lệnh đó. Câu SELECT phía sau đọc bảng tạm như đọc bảng thật.',
      },
      {
        kind: 'choice',
        id: 'kt3-t5',
        title: 'RANK cho phép hòa',
        topic: 'RANK',
        difficulty: 'Khó',
        prompt: 'Hai tài khoản cùng số dư cao nhất. RANK và ROW_NUMBER khác nhau thế nào?',
        options: [
          { id: 'a', text: 'Cả hai luôn gán hạng 1 và 2 khác nhau' },
          { id: 'b', text: 'RANK cho cả hai hạng 1 rồi nhảy hạng; ROW_NUMBER vẫn gán hai số khác nhau' },
          { id: 'c', text: 'ROW_NUMBER cho phép hòa, RANK thì không' },
          { id: 'd', text: 'RANK chỉ dùng được khi có GROUP BY' },
        ],
        correctOptionId: 'b',
        explanation:
          'RANK cho hai dòng bằng nhau cùng hạng và nhảy số kế tiếp. ROW_NUMBER không bao giờ hòa.',
      },
      {
        kind: 'sql',
        id: 'kt3-q1',
        title: 'Tài khoản trên mức trung bình',
        topic: 'Subquery',
        difficulty: 'Khó',
        prompt:
          'Lấy account_number và balance của các tài khoản có số dư lớn hơn số dư trung bình toàn hệ thống.',
        solutionSql:
          'SELECT account_number, balance FROM accounts WHERE balance > (SELECT AVG(balance) FROM accounts)',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt3-q2',
        title: 'Khách chưa từng gửi tiền',
        topic: 'NOT EXISTS',
        difficulty: 'Khó',
        prompt:
          "Lấy full_name của khách chưa từng có giao dịch txn_type = 'DEPOSIT' trên bất kỳ tài khoản nào của họ.",
        solutionSql:
          "SELECT c.full_name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM accounts a JOIN transactions t ON t.account_id = a.account_id WHERE a.customer_id = c.customer_id AND t.txn_type = 'DEPOSIT')",
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt3-q3',
        title: 'Thành phố khách và chi nhánh',
        topic: 'UNION',
        difficulty: 'Khó',
        prompt:
          'Lấy danh sách city xuất hiện ở khách hàng hoặc ở chi nhánh. Mỗi thành phố chỉ một dòng.',
        solutionSql:
          'SELECT city FROM customers UNION SELECT city FROM branches',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt3-q4',
        title: 'Khách trên trung bình tổng số dư',
        topic: 'CTE',
        difficulty: 'Khó',
        prompt:
          'Tính tổng số dư từng khách (cộng mọi tài khoản). Chỉ giữ khách có tổng cao hơn trung bình của các tổng đó. Hiển thị full_name và tong_so_du. Dùng CTE.',
        solutionSql:
          'WITH tong AS (SELECT c.full_name AS full_name, SUM(a.balance) AS tong_so_du FROM customers c JOIN accounts a ON a.customer_id = c.customer_id GROUP BY c.full_name) SELECT full_name, tong_so_du FROM tong WHERE tong_so_du > (SELECT AVG(tong_so_du) FROM tong)',
        orderMatters: false,
      },
      {
        kind: 'sql',
        id: 'kt3-q5',
        title: 'Xếp hạng số dư toàn hệ thống',
        topic: 'Window · RANK',
        difficulty: 'Khó',
        prompt:
          'Với mỗi tài khoản, hiển thị account_number, balance và hang. hang dùng RANK() theo balance giảm dần trên toàn bộ tài khoản.',
        solutionSql:
          'SELECT account_number, balance, RANK() OVER (ORDER BY balance DESC) AS hang FROM accounts',
        orderMatters: false,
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

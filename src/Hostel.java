
public class Hostel {

    private static final int MAX_STUDENTS = 50;

    private Student[] students = new Student[MAX_STUDENTS];
    private int studentCount = 0;

    private Room[] rooms = new Room[8];

    public Hostel() {
        rooms[0] = new SingleRoom(101);
        rooms[1] = new SingleRoom(102);

        rooms[2] = new DoubleRoom(201);
        rooms[3] = new DoubleRoom(202);
        rooms[4] = new DoubleRoom(203);

        rooms[5] = new TripleRoom(301);
        rooms[6] = new TripleRoom(302);
        rooms[7] = new TripleRoom(303);
    }

    // Register a new student
    public void registerStudent(Student student)
            throws InvalidInputException {

        if (student == null) {
            throw new InvalidInputException("Student details cannot be empty!");
        }

        if (studentCount >= MAX_STUDENTS) {
            throw new InvalidInputException("Hostel student capacity is full!");
        }

        if (student.getName() == null || student.getName().trim().isEmpty()
                || student.getPhone() == null
                || !student.getPhone().matches("[0-9]{10}")
                || student.getAge() < 16
                || student.getAge() > 60
                || student.getStudentId() == null
                || student.getStudentId().trim().isEmpty()
                || student.getDepartment() == null
                || student.getDepartment().trim().isEmpty()) {

            throw new InvalidInputException("Invalid student details!");
        }

        for (int i = 0; i < studentCount; i++) {
            if (students[i].getStudentId().equalsIgnoreCase(
                    student.getStudentId())) {
                throw new InvalidInputException("Student ID already exists!");
            }
        }

        students[studentCount++] = student;

        System.out.println("Student registered successfully!");
    }

    // Find student using student ID
    public Student findStudent(String studentId) {

        for (int i = 0; i < studentCount; i++) {
            if (students[i].getStudentId().equalsIgnoreCase(studentId)) {
                return students[i];
            }
        }

        return null;
    }

    // Display all available rooms
    public void displayAvailableRooms() {

        System.out.println("\n===== AVAILABLE ROOMS =====");

        boolean found = false;

        for (Room room : rooms) {
            if (room.isAvailable()) {
                room.displayRoomDetails();
                System.out.println("-------------------------");
                found = true;
            }
        }

        if (!found) {
            System.out.println("No rooms available!");
        }
    }

    // Allocate room to a student
    public void allocateRoom(String studentId, int roomNumber)
            throws InvalidInputException {

        Student student = findStudent(studentId);

        if (student == null) {
            throw new InvalidInputException("Student not found!");
        }

        if (student.getAllocatedRoom() != null) {
            throw new InvalidInputException(
                    "Student already has an allocated room!");
        }

        Room selectedRoom = null;

        for (Room room : rooms) {
            if (room.getRoomNumber() == roomNumber) {
                selectedRoom = room;
                break;
            }
        }

        if (selectedRoom == null) {
            throw new InvalidInputException("Invalid room number!");
        }

        if (!selectedRoom.isAvailable()) {
            throw new InvalidInputException("Room is already full!");
        }

        selectedRoom.allocateBed();
        student.setAllocatedRoom(selectedRoom);

        System.out.println("Room allocated successfully!");
    }

    // Change room allocation
    public void changeRoom(String studentId, int newRoomNumber)
            throws InvalidInputException {

        Student student = findStudent(studentId);

        if (student == null) {
            throw new InvalidInputException("Student not found!");
        }

        Room oldRoom = student.getAllocatedRoom();

        if (oldRoom == null) {
            throw new InvalidInputException(
                    "Student does not have an allocated room!");
        }

        Room newRoom = null;

        for (Room room : rooms) {
            if (room.getRoomNumber() == newRoomNumber) {
                newRoom = room;
                break;
            }
        }

        if (newRoom == null) {
            throw new InvalidInputException("Invalid room number!");
        }

        if (oldRoom == newRoom) {
            throw new InvalidInputException(
                    "Student is already in this room!");
        }

        if (!newRoom.isAvailable()) {
            throw new InvalidInputException("Selected room is full!");
        }

        newRoom.allocateBed();
        oldRoom.vacateBed();

        student.setAllocatedRoom(newRoom);

        System.out.println("Room changed successfully!");
    }

    // Display all registered students
    public void displayStudents() {

        System.out.println("\n===== STUDENT DETAILS =====");

        if (studentCount == 0) {
            System.out.println("No students registered!");
            return;
        }

        for (int i = 0; i < studentCount; i++) {
            students[i].displayDetails();
            System.out.println("-------------------------");
        }
    }

    // Display details of a particular student
    public void displayStudent(String studentId)
            throws InvalidInputException {

        Student student = findStudent(studentId);

        if (student == null) {
            throw new InvalidInputException("Student not found!");
        }

        student.displayDetails();

        if (student.getAllocatedRoom() != null) {
            System.out.println("Monthly Hostel Fee: Rs."
                    + student.getAllocatedRoom().calculateFee());
        }
    }

    // Calculate hostel fee
  
public double calculateHostelFee(String studentId)
        throws InvalidInputException {

    Student student = findStudent(studentId);

    if (student == null) {
        throw new InvalidInputException("Student not found!");
    }

    return calculateHostelFee(student);
}

// Method overloading
public double calculateHostelFee(Student student)
        throws InvalidInputException {

    if (student == null || student.getAllocatedRoom() == null) {
        throw new InvalidInputException(
                "No room allocated to this student!");
    }

    return student.getAllocatedRoom().calculateFee();
}
    // Display room occupancy summary
    public void displayRoomSummary() {

        System.out.println("\n===== ROOM OCCUPANCY SUMMARY =====");

        for (Room room : rooms) {
            System.out.println(
                    "Room " + room.getRoomNumber()
                    + " | Type: " + room.getRoomType()
                    + " | Occupied: " + room.getOccupiedBeds()
                    + " | Available: " + room.getAvailableBeds()
            );
        }

        System.out.println("Total Registered Students: " + studentCount);
    }
}

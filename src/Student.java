
public class Student extends Person {
    private String studentId;
    private String department;
    private Room allocatedRoom;

    public Student(String name, int age, String phone,
                   String studentId, String department) {

        super(name, age, phone);
        this.studentId = studentId;
        this.department = department;
        this.allocatedRoom = null;
    }

    public String getStudentId() {
        return studentId;
    }

    public String getDepartment() {
        return department;
    }

    public Room getAllocatedRoom() {
        return allocatedRoom;
    }

    public void setAllocatedRoom(Room room) {
        this.allocatedRoom = room;
    }

    @Override
    public void displayDetails() {
        super.displayDetails();
        System.out.println("Student ID: " + studentId);
        System.out.println("Department: " + department);

        if (allocatedRoom == null) {
            System.out.println("Room: Not Allocated");
        } else {
            System.out.println("Room Number: " + allocatedRoom.getRoomNumber());
        }
    }
}

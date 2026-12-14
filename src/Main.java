
import java.util.Scanner;

public class Main {

    private static Scanner sc = new Scanner(System.in);
    private static Hostel hostel = new Hostel();

    public static void main(String[] args) {

        int choice;

        System.out.println("======================================");
        System.out.println("   HOSTEL ROOM ALLOCATION SYSTEM");
        System.out.println("======================================");

        do {
            displayMenu();

            choice = readInt("Enter your choice: ");

            try {
                switch (choice) {

                    case 1:
                        registerStudent();
                        break;

                    case 2:
                        hostel.displayAvailableRooms();
                        break;

                    case 3:
                        allocateRoom();
                        break;

                    case 4:
                        viewStudent();
                        break;

                    case 5:
                        changeRoom();
                        break;

                    case 6:
                        calculateFee();
                        break;

                    case 7:
                        hostel.displayStudents();
                        break;

                    case 8:
                        hostel.displayRoomSummary();
                        break;

                    case 0:
                        System.out.println(
                                "Thank you for using Hostel Management System!"
                        );
                        break;

                    default:
                        System.out.println("Invalid choice! Try again.");
                }

            } catch (InvalidInputException e) {
                System.out.println("Error: " + e.getMessage());

            } catch (IllegalStateException e) {
                System.out.println("Error: " + e.getMessage());
            }

        } while (choice != 0);

        sc.close();
    }

    // Display main menu
    public static void displayMenu() {

        System.out.println("\n========== MAIN MENU ==========");
        System.out.println("1. Register Student");
        System.out.println("2. Display Available Rooms");
        System.out.println("3. Allocate Room");
        System.out.println("4. View Student Details");
        System.out.println("5. Change Room");
        System.out.println("6. Calculate Hostel Fee");
        System.out.println("7. Display All Students");
        System.out.println("8. Display Room Occupancy Summary");
        System.out.println("0. Exit");
        System.out.println("===============================");
    }

    // Read integer safely
    public static int readInt(String message) {

        while (true) {
            System.out.print(message);

            try {
                return Integer.parseInt(sc.nextLine().trim());

            } catch (NumberFormatException e) {
                System.out.println("Please enter a valid number!");
            }
        }
    }

    // Register student
    public static void registerStudent()
            throws InvalidInputException {

        System.out.println("\n===== STUDENT REGISTRATION =====");

        System.out.print("Enter Student Name: ");
        String name = sc.nextLine();

        int age = readInt("Enter Age: ");

        System.out.print("Enter Phone Number: ");
        String phone = sc.nextLine();

        System.out.print("Enter Student ID: ");
        String studentId = sc.nextLine();

        System.out.print("Enter Department: ");
        String department = sc.nextLine();

        Student student = new Student(
                name, age, phone, studentId, department
        );

        hostel.registerStudent(student);
    }

    // Allocate room
    public static void allocateRoom()
            throws InvalidInputException {

        System.out.println("\n===== ROOM ALLOCATION =====");

        System.out.print("Enter Student ID: ");
        String studentId = sc.nextLine();

        hostel.displayAvailableRooms();

        int roomNumber = readInt("Enter Room Number: ");

        hostel.allocateRoom(studentId, roomNumber);
    }

    // View student details
    public static void viewStudent()
            throws InvalidInputException {

        System.out.print("\nEnter Student ID: ");
        String studentId = sc.nextLine();

        hostel.displayStudent(studentId);
    }

    // Change room
    public static void changeRoom()
            throws InvalidInputException {

        System.out.println("\n===== CHANGE ROOM =====");

        System.out.print("Enter Student ID: ");
        String studentId = sc.nextLine();

        hostel.displayAvailableRooms();

        int roomNumber = readInt("Enter New Room Number: ");

        hostel.changeRoom(studentId, roomNumber);
    }

    // Calculate hostel fee
    public static void calculateFee()
            throws InvalidInputException {

        System.out.print("\nEnter Student ID: ");
        String studentId = sc.nextLine();

        double fee = hostel.calculateHostelFee(studentId);

        System.out.println("Monthly Hostel Fee: Rs." + fee);
    }
}

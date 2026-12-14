
public abstract class Room {
    private int roomNumber;
    private int capacity;
    private int occupiedBeds;
    private double monthlyFee;
    private RoomType roomType;

    public Room(int roomNumber, int capacity,
                double monthlyFee, RoomType roomType) {

        this.roomNumber = roomNumber;
        this.capacity = capacity;
        this.monthlyFee = monthlyFee;
        this.roomType = roomType;
        this.occupiedBeds = 0;
    }

    public int getRoomNumber() {
        return roomNumber;
    }

    public int getCapacity() {
        return capacity;
    }

    public int getOccupiedBeds() {
        return occupiedBeds;
    }

    public double getMonthlyFee() {
        return monthlyFee;
    }

    public RoomType getRoomType() {
        return roomType;
    }

    public int getAvailableBeds() {
        return capacity - occupiedBeds;
    }

    public boolean isAvailable() {
        return occupiedBeds < capacity;
    }

    public void allocateBed() {
        if (!isAvailable()) {
            throw new IllegalStateException("Room is full!");
        }
        occupiedBeds++;
    }

    public void vacateBed() {
        if (occupiedBeds <= 0) {
            throw new IllegalStateException("Room is already empty!");
        }
        occupiedBeds--;
    }

    public double calculateFee() {
        return monthlyFee;
    }

    public abstract void displayRoomDetails();
}

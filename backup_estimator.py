"""Estimate storage and transfer time for one lab backup."""
import math


def read_positive(prompt, whole=False):
    while True:
        try:
            value = int(input(prompt)) if whole else float(input(prompt))
            if value > 0 and (whole or math.isfinite(value)):
                return value
        except ValueError:
            pass
        if whole:
            print("Enter a positive whole number.")
        else:
            print("Enter a positive number.")


def main():
    count = read_positive("Number of files: ", whole=True)
    total_mb = 0
    for number in range(1, count + 1):
        total_mb += read_positive(f"File {number} size (MB): ")

    available_mb = read_positive("Available storage (GB): ") * 1024
    speed = read_positive("Transfer speed (Mbps): ")
    seconds = total_mb * 8 / speed  # Each byte contains eight bits.

    print(f"Total size: {total_mb:.2f} MB")
    print(f"Estimated time: {seconds:.2f} seconds")
    if seconds >= 60:
        # Round once before splitting so 59.999 seconds carries into a minute.
        hours, remainder = divmod(round(seconds, 2), 3600)
        minutes, remaining_seconds = divmod(remainder, 60)
        print(f"Duration: {int(hours)}h {int(minutes)}m {remaining_seconds:.2f}s")

    if total_mb <= available_mb:
        print("Backup fits.")
        remaining_mb = available_mb - total_mb
        print(f"Space left: {remaining_mb:.2f} MB")
        if remaining_mb < available_mb * 0.10:
            print("Warning: less than 10% of the available space will remain.")
    else:
        print(f"Backup does not fit. Need {total_mb - available_mb:.2f} MB more.")


if __name__ == "__main__":
    main()


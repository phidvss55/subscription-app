from main import build_runner


def main() -> None:
    runner = build_runner()

    assert runner.fast_api is not None
    print("Vision agent runner created successfully.")


if __name__ == "__main__":
    main()

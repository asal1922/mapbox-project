import IconShape from "../common/icon";
import { SAVED_LOCATIONS } from "./strings";

const SavedLocations = () => {
  return (
    <div className="bg-white pl-5">
      <div className="grid grid-cols-3 text-sm text-gray-800">
        {SAVED_LOCATIONS.map((item:any) => (
          <div
            key={item.id}
            className={`flex items-center justify-center gap-1 py-1 relative
              ${
                item.withDivider
                  ? "after:content-[''] after:absolute after:left-0 after:top-1/2 after:-translate-y-1/2 after:w-px after:h-6 after:bg-gray-200"
                  : ""
              }
            `}
          >
            {item.isRounded ? (
              <div className="w-7 h-7 flex items-center justify-center bg-gray-100 rounded-full">
                <IconShape
                  name={item.icon}
                  className="w-4 h-4 text-gray-600"
                />
              </div>
            ) : (
              <IconShape
                name={item.icon}
                className="w-6 h-6 text-gray-600"
              />
            )}

            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedLocations;
{inputFields.map((inputField, index) => (
    <div
      style={{
        display: 'flex',
        gap: '10px',
        alignItems: 'center',
      }}
    >
      <Autocomplete
        style={{ flex: 10 }} // Adjust this value to allocate more space
        options={itemOptions} // Array of item options
        getOptionLabel={(option) => option.name || ''} // Specify what property to display
        renderInput={(params) => (
          <TextField
            {...params}
            label="Item Description"
            variant="outlined"
            name="itemId"
          />
        )}
        value={
          itemOptions.find(
            (item: any) => item.id === inputField.itemId
          ) || null
        } // Set selected value
        onChange={(event, newValue) => {
          onHandleChangeInput(
            index,
            {
              target: {
                name: 'itemId',
                value: newValue?.id || '',
              },
            },
            'itemId'
          )
        }}
        isOptionEqualToValue={(option, value) =>
          option.id === value.id
        } // Ensures matching options
      />
    </div>

    <div
      style={{
        display: 'flex',
        gap: '10px',
        alignItems: 'center',
      }}
    >
      <TextField
        name="itemQuantity"
        label="Quantity"
        variant="outlined"
        required
        value={inputField.itemQuantity}
        style={{ flex: 1 }}
        onChange={(event) =>
          onHandleChangeInput(index, event, 'itemQuantity')
        }
      />
      <TextField
        name="price"
        label="Unit Price"
        variant="outlined"
        required
        value={inputField.price}
        style={{ flex: 1 }}
        onChange={(event) =>
          onHandleChangeInput(index, event, 'price')
        }
      />
      <IconButton
        disabled={inputFields.length < 2}
        onClick={() => onHandleRemoveInput(index)}
      >
        <RemoveIcon />
      </IconButton>
      <IconButton
        disabled={inputFields.length > 11}
        onClick={() => onHandleAddInput(index)}
      >
        <AddIcon />
      </IconButton>                        
    </div>
     {/* Accessory Selection */}
  {inputField.performaInvoiceAccessoryListRequest.map(
    (accessory, accessoryIndex) => (
      <div
        key={`accessory-${index}-${accessoryIndex}`}
        style={{
          display: 'flex',
          gap: '50px',
          alignItems: 'center',
          marginTop: '10px',
        }}
      >
        <Autocomplete
          style={{ flex: 5 }}
          options={accessoryItem}
          getOptionLabel={(option) => option.name || ''}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Accessory Item"
              variant="outlined"
              name="accessoryId"
            />
          )}
          value={
            accessoryItem.find(
              (item) => item.id === accessory.accessoryId
            ) || null
          }
          onChange={(event, newValue) => {
            onHandleChangeInput(
              index,
              {
                target: {
                  name: 'accessoryId',
                  value: newValue?.id || '',
                },
              },
              'accessoryId',
              accessoryIndex
            )
          }}
          isOptionEqualToValue={(option, value) =>
            option.id === value.id
          }
        />

        <IconButton
          disabled={
            inputField.performaInvoiceAccessoryListRequest
              .length < 2
          }
          onClick={() =>
            onHandleRemoveInput4(index, accessoryIndex)
          }
        >
          <RemoveIcon />
        </IconButton>
        <IconButton
          disabled={
            inputField.performaInvoiceAccessoryListRequest
              .length > 11
          }
          onClick={() => onHandleAddInput4(index)}
        >
          <AddIcon />
        </IconButton>
      </div>
    )
  )}
</div>
)}